//! Read-only Git probing for project resolution (plan §15.1). Uses the `git` executable,
//! never writes to the repository (R8), and degrades to "no Git signal" on any failure.

use std::path::{Path, PathBuf};
use std::process::{Command, Stdio};

use crate::resolve::normalize_remote;

#[derive(Debug, Clone, Default, PartialEq, Eq)]
pub struct GitInfo {
    /// Top-level directory of the working tree.
    pub root: Option<PathBuf>,
    /// First root commit (lexicographically smallest when there are several). Stable across
    /// clones and forks.
    pub root_commit: Option<String>,
    /// `origin` remote, normalized with [`normalize_remote`].
    pub remote: Option<String>,
}

impl GitInfo {
    pub fn is_repo(&self) -> bool {
        self.root.is_some()
    }
}

/// Probe `cwd`. Returns an empty [`GitInfo`] outside a repository or without `git`.
pub fn probe(cwd: &Path) -> GitInfo {
    let Some(root) = git(cwd, &["rev-parse", "--show-toplevel"]) else {
        return GitInfo::default();
    };
    let root_commit = git(cwd, &["rev-list", "--max-parents=0", "HEAD"])
        .and_then(|out| out.lines().map(str::to_owned).min());
    let remote = git(cwd, &["config", "--get", "remote.origin.url"])
        .as_deref()
        .and_then(normalize_remote);
    GitInfo {
        root: Some(PathBuf::from(root)),
        root_commit,
        remote,
    }
}

fn git(cwd: &Path, args: &[&str]) -> Option<String> {
    let out = Command::new("git")
        .arg("-C")
        .arg(cwd)
        .args(args)
        .env("GIT_TERMINAL_PROMPT", "0")
        .stdin(Stdio::null())
        .stderr(Stdio::null())
        .output()
        .ok()?;
    if !out.status.success() {
        return None;
    }
    let s = String::from_utf8(out.stdout).ok()?.trim().to_string();
    (!s.is_empty()).then_some(s)
}

#[cfg(test)]
mod tests {
    use super::*;

    fn run(dir: &Path, args: &[&str]) -> bool {
        Command::new("git")
            .arg("-C")
            .arg(dir)
            .args(args)
            .stdout(Stdio::null())
            .stderr(Stdio::null())
            .status()
            .is_ok_and(|s| s.success())
    }

    #[test]
    fn outside_a_repo_has_no_signal() {
        let dir = tempfile::tempdir().unwrap();
        assert_eq!(probe(dir.path()), GitInfo::default());
    }

    #[test]
    fn reads_root_commit_and_remote() {
        let dir = tempfile::tempdir().unwrap();
        let d = dir.path();
        if !run(d, &["init", "-q"]) {
            eprintln!("git not available; skipping");
            return;
        }
        assert!(run(
            d,
            &[
                "-c",
                "user.name=t",
                "-c",
                "user.email=t@t",
                "commit",
                "-q",
                "--allow-empty",
                "-m",
                "root"
            ]
        ));
        assert!(run(
            d,
            &["remote", "add", "origin", "git@github.com:User/App.git"]
        ));
        std::fs::create_dir(d.join("sub")).unwrap();

        let info = probe(&d.join("sub"));
        assert!(info.is_repo());
        assert_eq!(info.root_commit.as_deref().map(str::len), Some(40));
        assert_eq!(info.remote.as_deref(), Some("github.com/user/app"));
    }
}
