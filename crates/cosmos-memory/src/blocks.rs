//! Managed blocks inside memory documents (plan §14.3).
//!
//! ```markdown
//! <!-- cosmos:begin section=summary -->
//! (rewritten by the consolidator)
//! <!-- cosmos:end -->
//! ```
//!
//! Everything outside a block belongs to the user and is preserved byte for byte. A
//! malformed document is reported as an error instead of being "repaired": guessing where a
//! block ends could delete user text.

use std::ops::Range;

const BEGIN_PREFIX: &str = "<!-- cosmos:begin section=";
const MARKER_SUFFIX: &str = "-->";
const END_MARKER: &str = "<!-- cosmos:end -->";

#[derive(Debug, Clone, PartialEq, Eq, thiserror::Error)]
pub enum BlockError {
    #[error("line {line}: section `{section}` is never closed")]
    Unclosed { section: String, line: usize },
    #[error("line {line}: section `{inner}` starts inside `{outer}`")]
    Nested {
        outer: String,
        inner: String,
        line: usize,
    },
    #[error("line {line}: `cosmos:end` without a matching begin")]
    StrayEnd { line: usize },
    #[error("section `{section}` appears more than once")]
    Duplicate { section: String },
    #[error("invalid section name `{0}` (use a-z, 0-9, `-` and `_`)")]
    InvalidName(String),
}

/// A managed block found in a document.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Block {
    pub section: String,
    /// Byte range of the body: from the line after the begin marker up to the end marker line.
    pub body: Range<usize>,
}

/// Find every managed block, in document order.
pub fn parse(doc: &str) -> Result<Vec<Block>, BlockError> {
    let mut blocks: Vec<Block> = Vec::new();
    let mut open: Option<(String, usize, usize)> = None; // (section, body start, line)
    let mut offset = 0;

    for (idx, raw) in doc.split_inclusive('\n').enumerate() {
        let line_no = idx + 1;
        let line = raw.trim();
        if let Some(rest) = line.strip_prefix(BEGIN_PREFIX) {
            let name = rest
                .strip_suffix(MARKER_SUFFIX)
                .map(str::trim)
                .unwrap_or(rest);
            validate_name(name)?;
            if let Some((outer, _, _)) = &open {
                return Err(BlockError::Nested {
                    outer: outer.clone(),
                    inner: name.into(),
                    line: line_no,
                });
            }
            if blocks.iter().any(|b| b.section == name) {
                return Err(BlockError::Duplicate {
                    section: name.into(),
                });
            }
            open = Some((name.into(), offset + raw.len(), line_no));
        } else if line == END_MARKER {
            let (section, start, _) = open.take().ok_or(BlockError::StrayEnd { line: line_no })?;
            blocks.push(Block {
                section,
                body: start..offset,
            });
        }
        offset += raw.len();
    }

    match open {
        Some((section, _, line)) => Err(BlockError::Unclosed { section, line }),
        None => Ok(blocks),
    }
}

/// Body of `section`, if present.
pub fn get<'a>(doc: &'a str, section: &str) -> Result<Option<&'a str>, BlockError> {
    Ok(parse(doc)?
        .into_iter()
        .find(|b| b.section == section)
        .map(|b| &doc[b.body]))
}

/// Replace the body of `section`, or append the block at the end of the document when it is
/// missing. Text outside the block is never touched. Line endings follow the document.
pub fn replace(doc: &str, section: &str, body: &str) -> Result<String, BlockError> {
    validate_name(section)?;
    let blocks = parse(doc)?;
    let nl = if doc.contains("\r\n") { "\r\n" } else { "\n" };
    let body = normalize_body(body, nl);

    if let Some(block) = blocks.iter().find(|b| b.section == section) {
        let mut out = String::with_capacity(doc.len() + body.len());
        out.push_str(&doc[..block.body.start]);
        out.push_str(&body);
        out.push_str(&doc[block.body.end..]);
        return Ok(out);
    }

    let mut out = doc.to_string();
    if !out.is_empty() && !out.ends_with('\n') {
        out.push_str(nl);
    }
    if !out.is_empty() {
        out.push_str(nl);
    }
    out.push_str(&format!("{BEGIN_PREFIX}{section} {MARKER_SUFFIX}{nl}"));
    out.push_str(&body);
    out.push_str(END_MARKER);
    out.push_str(nl);
    Ok(out)
}

fn normalize_body(body: &str, nl: &str) -> String {
    let trimmed = body.trim_end_matches(['\n', '\r']);
    if trimmed.is_empty() {
        return String::new();
    }
    let mut out = trimmed.replace("\r\n", "\n").replace('\n', nl);
    out.push_str(nl);
    out
}

fn validate_name(name: &str) -> Result<(), BlockError> {
    let ok = !name.is_empty()
        && name
            .bytes()
            .all(|b| b.is_ascii_lowercase() || b.is_ascii_digit() || b == b'-' || b == b'_');
    if ok {
        Ok(())
    } else {
        Err(BlockError::InvalidName(name.into()))
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    const DOC: &str = "\
---
cosmos_doc: context
---
# Projeto

<!-- cosmos:begin section=summary -->
**Objetivo:** antigo.
<!-- cosmos:end -->

## Notas do usuário
texto livre
";

    #[test]
    fn reads_a_block() {
        assert_eq!(
            get(DOC, "summary").unwrap(),
            Some("**Objetivo:** antigo.\n")
        );
        assert_eq!(get(DOC, "tasks").unwrap(), None);
    }

    #[test]
    fn replace_keeps_user_text_intact() {
        let out = replace(DOC, "summary", "**Objetivo:** novo.\n**Stack:** Rust").unwrap();
        assert!(out.contains("**Objetivo:** novo.\n**Stack:** Rust\n<!-- cosmos:end -->"));
        assert!(!out.contains("antigo"));
        let user_part = |s: &str| s[s.find("## Notas").unwrap()..].to_string();
        assert_eq!(user_part(&out), user_part(DOC));
        assert!(out.starts_with("---\ncosmos_doc: context\n---\n# Projeto\n\n"));
    }

    #[test]
    fn replace_is_idempotent() {
        let once = replace(DOC, "summary", "x").unwrap();
        assert_eq!(replace(&once, "summary", "x").unwrap(), once);
    }

    #[test]
    fn appends_missing_block() {
        let out = replace("# T\nlivre", "tasks", "- T-001").unwrap();
        assert_eq!(
            out,
            "# T\nlivre\n\n<!-- cosmos:begin section=tasks -->\n- T-001\n<!-- cosmos:end -->\n"
        );
        assert_eq!(get(&out, "tasks").unwrap(), Some("- T-001\n"));
    }

    #[test]
    fn keeps_crlf_documents_crlf() {
        let doc = DOC.replace('\n', "\r\n");
        let out = replace(&doc, "summary", "a\nb").unwrap();
        assert!(out.contains("a\r\nb\r\n<!-- cosmos:end -->"));
        assert!(!out.replace("\r\n", "").contains('\n'));
    }

    #[test]
    fn empty_body_is_allowed() {
        let out = replace(DOC, "summary", "").unwrap();
        assert_eq!(get(&out, "summary").unwrap(), Some(""));
    }

    #[test]
    fn rejects_malformed_documents() {
        let unclosed = "<!-- cosmos:begin section=a -->\nx\n";
        assert!(matches!(
            parse(unclosed),
            Err(BlockError::Unclosed { line: 1, .. })
        ));

        let nested = "<!-- cosmos:begin section=a -->\n<!-- cosmos:begin section=b -->\n";
        assert!(matches!(
            parse(nested),
            Err(BlockError::Nested { line: 2, .. })
        ));

        assert!(matches!(
            parse("x\n<!-- cosmos:end -->\n"),
            Err(BlockError::StrayEnd { line: 2 })
        ));

        let dup = "<!-- cosmos:begin section=a -->\n<!-- cosmos:end -->\n\
                   <!-- cosmos:begin section=a -->\n<!-- cosmos:end -->\n";
        assert!(matches!(parse(dup), Err(BlockError::Duplicate { .. })));

        assert!(matches!(
            replace("", "Bad Name", ""),
            Err(BlockError::InvalidName(_))
        ));
    }

    #[test]
    fn markers_inside_text_lines_are_ignored() {
        let doc = "Use `<!-- cosmos:end -->` to close a block.\n";
        assert_eq!(parse(doc).unwrap(), vec![]);
    }
}
