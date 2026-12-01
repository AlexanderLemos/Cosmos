//! Project resolution (plan §15): which project does a session in `cwd` belong to?
//!
//! The decision is a pure function over candidates found by the caller (bindings in the
//! internal database, the optional repo manifest). Probing Git lives in [`crate::git`].

use std::path::{Component, Path, PathBuf};

use cosmos_core::ProjectId;

/// Where a candidate came from, with its confidence (plan §15.1).
#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord)]
pub enum Signal {
    /// Session already bound to this project in the same harness and `cwd`.
    PreviousSession,
    GitRemote,
    GitRootCommit,
    /// A bound path that contains `cwd`. `depth` = number of components of the bound path.
    Path {
        depth: usize,
    },
    /// `.cosmos/project.json` in the repository (only when enabled, D1).
    Marker,
    /// Chosen by the user or by `cosmos_open_project`.
    Explicit,
}

impl Signal {
    pub fn confidence(self) -> f32 {
        match self {
            Self::Explicit => 1.0,
            Self::Marker => 0.98,
            Self::Path { .. } => 0.95,
            Self::GitRootCommit => 0.9,
            Self::GitRemote => 0.85,
            Self::PreviousSession => 0.8,
        }
    }
}

#[derive(Debug, Clone, PartialEq)]
pub struct Candidate {
    pub project: ProjectId,
    pub signal: Signal,
}

#[derive(Debug, Clone, PartialEq)]
pub enum Resolution {
    Use {
        project: ProjectId,
        signal: Signal,
    },
    /// Ask the user; nothing is written until they choose (plan §15.2).
    Ambiguous(Vec<ProjectId>),
    /// No binding and `cwd` is a place where projects should not be created implicitly.
    UnsafeLocation,
    /// No binding: the caller may create a provisional project or wait for the next prompt.
    NoMatch,
}

/// Decide the project from candidates.
///
/// Rules, in order:
/// 1. An explicit choice wins.
/// 2. Among path bindings only the most specific (deepest) counts, so subdirectories of a
///    monorepo can belong to different projects.
/// 3. A path binding overrides repo-wide signals (root commit, remote), which every
///    subdirectory shares. A marker that disagrees with the path is ambiguous (plan §15.4).
/// 4. Strong signals pointing to two or more projects are ambiguous.
/// 5. A previous session is used only when no strong signal exists.
pub fn decide(candidates: &[Candidate], cwd_is_unsafe: bool) -> Resolution {
    if let Some(c) = candidates.iter().find(|c| c.signal == Signal::Explicit) {
        return Resolution::Use {
            project: c.project,
            signal: c.signal,
        };
    }

    let deepest = candidates
        .iter()
        .filter_map(|c| match c.signal {
            Signal::Path { depth } => Some(depth),
            _ => None,
        })
        .max();

    let strong: Vec<&Candidate> = candidates
        .iter()
        .filter(|c| match c.signal {
            Signal::Marker => true,
            Signal::Path { depth } => Some(depth) == deepest,
            Signal::GitRootCommit | Signal::GitRemote => deepest.is_none(),
            Signal::Explicit | Signal::PreviousSession => false,
        })
        .collect();

    if let Some(res) = pick(&strong) {
        return res;
    }

    let previous: Vec<&Candidate> = candidates
        .iter()
        .filter(|c| c.signal == Signal::PreviousSession)
        .collect();
    if let Some(res) = pick(&previous) {
        return res;
    }

    if cwd_is_unsafe {
        Resolution::UnsafeLocation
    } else {
        Resolution::NoMatch
    }
}

fn pick(candidates: &[&Candidate]) -> Option<Resolution> {
    let mut projects: Vec<ProjectId> = candidates.iter().map(|c| c.project).collect();
    projects.sort();
    projects.dedup();
    match projects.len() {
        0 => None,
        1 => {
            let best = candidates.iter().map(|c| c.signal).max()?;
            Some(Resolution::Use {
                project: projects[0],
                signal: best,
            })
        }
        _ => Some(Resolution::Ambiguous(projects)),
    }
}

/// If `bound` contains `cwd`, the [`Signal::Path`] for it. Both paths must be canonical
/// (see [`path_key`]).
pub fn path_signal(bound: &Path, cwd: &Path) -> Option<Signal> {
    cwd.starts_with(bound).then(|| Signal::Path {
        depth: bound.components().count(),
    })
}

/// Canonical form used to store and compare path bindings: resolves symlinks and `..`,
/// drops the Windows `\\?\` prefix and lowercases on Windows, where paths are
/// case-insensitive.
pub fn path_key(path: &Path) -> std::io::Result<PathBuf> {
    let canonical = std::fs::canonicalize(path)?;
    Ok(normalize_os(canonical))
}

#[cfg(windows)]
fn normalize_os(p: PathBuf) -> PathBuf {
    let s = p.to_string_lossy();
    let s = s.strip_prefix(r"\\?\").unwrap_or(&s);
    PathBuf::from(s.to_lowercase())
}

#[cfg(not(windows))]
fn normalize_os(p: PathBuf) -> PathBuf {
    p
}

/// Places where a project must not be created implicitly (plan §15.2): the home folder,
/// Desktop, Downloads, Documents, the filesystem root and drive roots.
pub fn is_unsafe_cwd(cwd: &Path, home: Option<&Path>) -> bool {
    let is_root = cwd
        .components()
        .all(|c| matches!(c, Component::RootDir | Component::Prefix(_)));
    if is_root {
        return true;
    }
    let Some(home) = home else {
        return false;
    };
    if cwd == home {
        return true;
    }
    let mut unsafe_dirs = vec![
        home.join("Desktop"),
        home.join("Downloads"),
        home.join("Documents"),
    ];
    unsafe_dirs.extend(
        [
            dirs::desktop_dir(),
            dirs::download_dir(),
            dirs::document_dir(),
        ]
        .into_iter()
        .flatten(),
    );
    unsafe_dirs.iter().any(|d| d == cwd)
}

/// Normalize a Git remote URL so that SSH and HTTPS forms of the same repository match:
/// `git@github.com:User/Repo.git` and `https://github.com/User/Repo` both become
/// `github.com/user/repo`. Credentials and ports are dropped. Local paths return `None`.
pub fn normalize_remote(url: &str) -> Option<String> {
    let url = url.trim();
    let (host, path) = if let Some((scheme, rest)) = url.split_once("://") {
        if scheme == "file" {
            return None;
        }
        let rest = rest.rsplit_once('@').map_or(rest, |(_, r)| r);
        let (authority, path) = rest.split_once('/')?;
        (authority.split(':').next()?, path)
    } else {
        // scp-like syntax: [user@]host:path
        let (left, path) = url.split_once(':')?;
        if left.contains('/') || left.len() == 1 {
            return None; // local path or Windows drive letter
        }
        (left.rsplit_once('@').map_or(left, |(_, h)| h), path)
    };
    let path = path.trim_matches('/');
    let path = path.strip_suffix(".git").unwrap_or(path);
    if host.is_empty() || path.is_empty() {
        return None;
    }
    Some(format!("{}/{}", host.to_lowercase(), path.to_lowercase()))
}

#[cfg(test)]
mod tests {
    use super::*;

    fn cand(project: ProjectId, signal: Signal) -> Candidate {
        Candidate { project, signal }
    }

    #[test]
    fn explicit_wins() {
        let (a, b) = (ProjectId::new(), ProjectId::new());
        let res = decide(&[cand(a, Signal::Marker), cand(b, Signal::Explicit)], false);
        assert_eq!(
            res,
            Resolution::Use {
                project: b,
                signal: Signal::Explicit
            }
        );
    }

    #[test]
    fn same_project_from_several_signals_uses_best() {
        let a = ProjectId::new();
        let res = decide(
            &[
                cand(a, Signal::GitRemote),
                cand(a, Signal::GitRootCommit),
                cand(a, Signal::PreviousSession),
            ],
            false,
        );
        assert_eq!(
            res,
            Resolution::Use {
                project: a,
                signal: Signal::GitRootCommit
            }
        );
    }

    #[test]
    fn monorepo_subdirectory_wins_over_repo_signals() {
        let (root, sub) = (ProjectId::new(), ProjectId::new());
        let res = decide(
            &[
                cand(root, Signal::Path { depth: 3 }),
                cand(sub, Signal::Path { depth: 4 }),
                cand(root, Signal::GitRootCommit),
                cand(root, Signal::GitRemote),
            ],
            false,
        );
        assert_eq!(
            res,
            Resolution::Use {
                project: sub,
                signal: Signal::Path { depth: 4 }
            }
        );
    }

    #[test]
    fn marker_disagreeing_with_path_is_ambiguous() {
        let (a, b) = (ProjectId::new(), ProjectId::new());
        let res = decide(
            &[cand(a, Signal::Marker), cand(b, Signal::Path { depth: 2 })],
            false,
        );
        assert!(matches!(res, Resolution::Ambiguous(v) if v.len() == 2));
    }

    #[test]
    fn two_repos_sharing_a_root_commit_are_ambiguous() {
        // e.g. a fork bound as a different project
        let (a, b) = (ProjectId::new(), ProjectId::new());
        let res = decide(
            &[
                cand(a, Signal::GitRootCommit),
                cand(b, Signal::GitRootCommit),
            ],
            false,
        );
        assert!(matches!(res, Resolution::Ambiguous(_)));
    }

    #[test]
    fn previous_session_only_as_fallback() {
        let (a, b) = (ProjectId::new(), ProjectId::new());
        assert_eq!(
            decide(
                &[cand(a, Signal::PreviousSession), cand(b, Signal::GitRemote)],
                false
            ),
            Resolution::Use {
                project: b,
                signal: Signal::GitRemote
            }
        );
        assert_eq!(
            decide(&[cand(a, Signal::PreviousSession)], true),
            Resolution::Use {
                project: a,
                signal: Signal::PreviousSession
            }
        );
    }

    #[test]
    fn no_candidates() {
        assert_eq!(decide(&[], false), Resolution::NoMatch);
        assert_eq!(decide(&[], true), Resolution::UnsafeLocation);
    }

    #[test]
    fn path_signal_requires_containment() {
        let bound = Path::new("/work/app");
        assert_eq!(
            path_signal(bound, Path::new("/work/app/src")),
            Some(Signal::Path { depth: 3 })
        );
        assert_eq!(path_signal(bound, Path::new("/work/application")), None);
    }

    #[test]
    fn unsafe_locations() {
        let home = Path::new("/home/ana");
        assert!(is_unsafe_cwd(Path::new("/"), Some(home)));
        assert!(is_unsafe_cwd(home, Some(home)));
        assert!(is_unsafe_cwd(&home.join("Downloads"), Some(home)));
        assert!(!is_unsafe_cwd(&home.join("Downloads/app"), Some(home)));
        assert!(!is_unsafe_cwd(&home.join("dev/app"), Some(home)));
    }

    #[test]
    fn normalizes_remotes() {
        let expected = Some("github.com/user/repo".to_string());
        for url in [
            "git@github.com:User/Repo.git",
            "https://github.com/User/Repo",
            "https://github.com/user/repo.git/",
            "ssh://git@github.com:22/user/repo.git",
            "https://token@github.com/user/repo",
        ] {
            assert_eq!(normalize_remote(url), expected, "{url}");
        }
        assert_eq!(normalize_remote("/srv/git/repo.git"), None);
        assert_eq!(normalize_remote("C:/repos/app"), None);
        assert_eq!(normalize_remote("file:///srv/repo"), None);
    }
}
