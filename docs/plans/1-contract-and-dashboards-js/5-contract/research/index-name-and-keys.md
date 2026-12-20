# The index's name, the form of a key, and what every path must meet

## Question

Under what fixed name does the index (`board-index/1`) stand, what form does a data document's key take, and what
must each file and path meet, so that one folder of the documents under one address is read the same way from a disk
on Windows, Linux and macOS, from GitHub Pages published by a GitHub Actions workflow, and through an HTTP server on
the machine that listens on the loopback address, with nothing a reader has to list a folder for?

An answer has to meet these requirements:

- The index lists, for each repository, each board's kind and title, the key of each data document the board is made
  from, where its data and its HTML board are on the machine, whether it follows a live run, and a revision that
  changes whenever its data does.
- Each data document stands under its key as the file its board's writer left, byte for byte, and is read whole. A
  reader learns of a change by reading the index again and comparing revisions.
- One layout serves a folder on disk, a static host, and an HTTP server on the machine that answers reads only, only
  for the documents the index names, each under its key, and takes no path from a request.
- A repository's name may begin with a dot, as `.github` and `.dashboards` do. Boards' data files are named
  `board.json` and `plan.json`, in folders such as `docs/plans/<n>-<slug>/`.
- Keys work in a folder on Windows (the one desktop built and tested in full), Linux and macOS, and in a URL path on
  GitHub Pages published by GitHub Actions. Paths stay inside Windows' 260-character limit.
- The project site serves the contract's fixtures as such a folder, and later the web application beside them.

## Bottom line

- **The index is `index.json` at the root of the address, and the address always ends in `/`.** One well-known file
  read first, with every other file named inside it, is how Cargo's sparse registry (`config.json`) and Helm's chart
  repositories (`index.yaml`) are served from plain HTTP hosts. The document says what it is through its schema name,
  so the file name need not repeat it, and no key can take the name, because every key has at least three segments.
- **A key is `<owner>/<repository>/<the data file's path in its repository>`**, for example
  `spartanlaboratories/!.dashboards/docs/plans/1-contract-and-dashboards-js/5-contract/plan.json`. The owner and the
  repository are written in lower case. A `!` stands before the repository's name when the name begins with `.`, `_`
  or `-`, or is a name Windows reserves. GitHub never puts `!` in a repository name, so no two repositories share a
  segment. The rest is the file's path in the repository, unchanged, which keeps the key while the board stays where
  it is, the same for every checkout and worktree that holds a copy of it. Readers treat a key as opaque: they fetch
  it relative to the index's address, and never build or parse one.
- **Every segment of a key meets one rule:** ASCII lower-case letters, digits, `.`, `_` and `-` only (and the one
  leading `!` of the repository segment). It does not begin with `.`, `_` or `-`, does not end with `.`, and its part
  before the first dot is not `con`, `prn`, `aux`, `nul`, `com1`–`com9` or `lpt1`–`lpt9`. The key ends in `.json`
  and is at most 160 characters long. The decisive fact is that the action that packs a GitHub Pages site,
  `actions/upload-pages-artifact`, has dropped every file and folder whose name begins with a dot since v4.0.0
  (2025-08-14), unless a workflow opts back in. A segment `.dashboards` would vanish from the Pages site without an
  error.
- **The index places a board on the machine by absolute `file:` URLs** (RFC 8089), as Node's
  `url.pathToFileURL(…).href` and the JVM's `Path.toUri()` write them, for the data file and for the HTML board. The
  index is read over HTTP as often as from a disk, so a relative path would have nothing to be relative to. A machine's
  native path differs by system.
- **Every document is served as `application/json` with no `charset` parameter**, in UTF-8 with no byte order mark.
  GitHub Pages takes the type from the `.json` extension. The JDK's `HttpServer` sends no `Content-Type` of its own,
  so an HTTP server on the machine sets it on every answer, with `X-Content-Type-Options: nosniff` and
  `Cache-Control: no-cache`. A reader that reads the index again on a timer asks for it with the fetch option
  `cache: "no-cache"`, so that no host's caching hides a new revision.

## Findings

### 1. The Pages workflow drops every name that begins with a dot

**Established consensus** (the action's own source, at each release). `actions/upload-pages-artifact` builds the
site's archive with `tar … --exclude=.git --exclude=.github --exclude=".[^/]*"` from v4.0.0 (2025-08-14). v5.0.0
(2026-04-08) made the last exclusion depend on a new input, `include-hidden-files`, whose default is `false`. v5.0.1
(2026-12-16) is the current release and keeps that default. GNU tar matches an unanchored exclusion against every
component of a member's name. A run of GNU tar 1.35 with the action's options over a trial folder confirmed it:
`spartanlaboratories/.dashboards/docs/plan.json` was left out, while `spartanlaboratories/!dashboards/docs/plan.json`
and `_x/a.json` were kept.

Sources: [`action.yml` at v5.0.1](https://github.com/actions/upload-pages-artifact/blob/v5.0.1/action.yml),
[`action.yml` at v4.0.0](https://github.com/actions/upload-pages-artifact/blob/v4.0.0/action.yml). Applies to v4.0.0
to v5.0.1.

### 2. A site built by Jekyll drops names that begin with `.`, `_`, `#` or `~`

**Established consensus** (Jekyll's documentation). A Pages site published from a branch is built by Jekyll unless
the branch holds `.nojekyll`. Jekyll leaves out "every file or directory beginning with the following characters: `.`,
`_`, `#` or `~`". The project site is published by a GitHub Actions workflow, which runs no Jekyll unless it chooses
to. A key rule that keeps all four characters off the start of a segment holds on either kind of site.

Sources: [Jekyll, "Directory Structure"](https://jekyllrb.com/docs/structure/) (retrieved 2026-12-20); GitHub Docs,
[`creating-a-github-pages-site.md`](https://github.com/github/docs/blob/92b5c4d58ad626ce9babb7aef4e37f687f76f1ca/content/pages/getting-started-with-github-pages/creating-a-github-pages-site.md)
at commit `92b5c4d` (2026-12-18).

### 3. GitHub Pages takes a file's media type from its extension, and its paths are case-sensitive

**Established consensus** (GitHub's documentation). GitHub Pages "supports more than 750 MIME types across thousands of
file extensions", generated from the mime-db project, and no type can be set per file or per repository. mime-db
maps `.json` to `application/json`, as Python's `mimetypes` and the JDK's `URLConnection.getFileNameMap()` also do on
this machine (JDK 21.0.13). A key that ends in `.json` is therefore served as JSON. A file with no extension gets a
default type, not JSON. GitHub's troubleshooting guide says "the name of the `index.html` file is case sensitive", so
`Index.html` does not stand for `index.html`. GitHub Pages paths are case-sensitive, while Windows and macOS file systems
ignore case by default. Keys in lower case read the same on all of them.

Sources: GitHub Docs at commit `92b5c4d` (2026-12-18):
[`creating-a-github-pages-site.md`](https://github.com/github/docs/blob/92b5c4d58ad626ce9babb7aef4e37f687f76f1ca/content/pages/getting-started-with-github-pages/creating-a-github-pages-site.md),
[`troubleshooting-404-errors-for-github-pages-sites.md`](https://github.com/github/docs/blob/92b5c4d58ad626ce9babb7aef4e37f687f76f1ca/content/pages/getting-started-with-github-pages/troubleshooting-404-errors-for-github-pages-sites.md).

### 4. Windows' rules for a name and a path

**Established consensus** (Microsoft's documentation, 2024).

- `< > : " / \ | ? *` and the control characters are reserved.
- `CON`, `PRN`, `AUX`, `NUL`, `COM1`–`COM9`, `LPT1`–`LPT9` and their superscript-digit forms are reserved names,
  also "followed immediately by an extension" (`NUL.txt` is `NUL`).
- A name must not end with a space or a period. A name may begin with a period.
- Names that differ only in case are the same name.
- A path is at most `MAX_PATH`, 260 characters with its terminating null, unless the machine's registry and the
  program's manifest both opt in to long paths.

Sources: ["Naming Files, Paths, and Namespaces"](https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file)
(last updated 2024-08-28); ["Maximum Path Length Limitation"](https://learn.microsoft.com/en-us/windows/win32/fileio/maximum-file-path-limitation)
(last updated 2024-07-16).

### 5. What a URL path may hold without percent-encoding

**Established consensus** (RFC 3986). A path segment is made of `pchar`: the unreserved characters
(`ALPHA / DIGIT / "-" / "." / "_" / "~"`), the sub-delimiters (which include `!`), `:` and `@`. `.` and `..` are
dot-segments, which a resolver removes. On this machine (Node 22.24.0), `encodeURIComponent("!.dashboards")` leaves
the text unchanged, and `new URL()` keeps `!` in a path as written. The JDK's `URI.getPath()` decodes `%21` to `!`,
so an HTTP server that compares the decoded path with the keys answers either spelling.

Source: [RFC 3986](https://www.rfc-editor.org/rfc/rfc3986), sections 2.2, 2.3 and 3.3.

### 6. GitHub's names: the alphabet of a repository and an owner

**Established consensus** for repositories (GitHub's documentation); **common practice** for owners (one well-kept
survey). A repository's name "must not exceed 100 characters, and can only contain ASCII letters, digits, and the
characters `.`, `-`, and `_`". An owner's name is at most 39 characters of letters, digits and single hyphens, and
does not begin with a hyphen. Neither alphabet holds `!`. A repository's name may therefore begin with `.`, `_` or
`-`, may be a Windows reserved name such as `aux`, and holds no `!` that an escape could be mistaken for.

Sources: GitHub Docs, [`data/reusables/repositories/repo-name.md`](https://github.com/github/docs/blob/92b5c4d58ad626ce9babb7aef4e37f687f76f1ca/data/reusables/repositories/repo-name.md)
at commit `92b5c4d` (2026-12-18); [`dead-claudia/github-limits`](https://github.com/dead-claudia/github-limits)
(retrieved 2026-12-08).

### 7. JSON's media type has no charset

**Established consensus** (RFC 8259). The media type is `application/json`. "No 'charset' parameter is defined for
this registration." JSON exchanged between open systems "MUST be encoded using UTF-8", and a byte order mark must not
be added to networked JSON.

Source: [RFC 8259](https://www.rfc-editor.org/rfc/rfc8259), sections 8.1 and 11.

### 8. The JDK's HTTP server sets no media type

**Established consensus** (a run on this machine). A `com.sun.net.httpserver.HttpServer` on JDK 21.0.13 that answers
`{}` without setting headers sends only `Date` and `Content-length`. Whatever type a document is served with is
therefore the server's own choice, set for every answer.

### 9. File URLs are the portable way to name a place on a machine

**Established consensus** (RFC 8089, and what both runtimes do). An absolute Windows path is written
`file:///c:/path/to/file`. Node's `url.pathToFileURL` and the JVM's `Path.toUri()` write `file:///…` with spaces and
other characters percent-encoded (`file:///home/me/my%20repo/.dashboards/plan.json`). The older
`java.io.File.toURI()` writes `file:/home/me/x.json` with one slash, which names the same file but differs as a string.
The dashboards skill already names a board in another worktree by `url.pathToFileURL(abs).href` in its
`docs/plans/.live/boards.js` marker.

Source: [RFC 8089](https://www.rfc-editor.org/rfc/rfc8089), appendices E.2 and E.3; runs of Node 22.24.0 and
JDK 21.0.13 on this machine.

## How comparable projects do it

- **The Go module proxy protocol** (`golang.org/x/mod`, `module/module.go` at commit
  [`f7327ef`](https://github.com/golang/mod/blob/f7327ef01283f41ade643437bc8f16d4a9655084/module/module.go),
  2026-12-14). It is designed to be served "from a tree of static files (which might be stored on a case-insensitive
  file system)". The protocol therefore "must never require two different casings of a URL path". Each upper-case
  letter is written as `!` and the lower-case letter (`github.com/!azure/azure-sdk-for-go`). `checkElem` refuses a
  path element that begins or ends with a dot ("leading dot in path element", "trailing dot in path element"), one
  whose part before the first dot is a name in `badWindowsNames` (`CON` … `LPT9`, compared ignoring case), and one
  that looks like a Windows short name (a `~` and digits). The key rule here takes the same checks, and uses `!` as
  its one escape, as Go does. Go's escaped paths stand in its module cache on Windows, Linux and macOS alike.
- **Cargo's registry index** ([Cargo Book, "Registry Index"](https://doc.rust-lang.org/cargo/reference/registry-index.html),
  retrieved 2026-12-19). "The root of the index contains a file named `config.json`", which "Cargo will attempt to
  fetch … before fetching any other files". Each crate then has one file at a path made from its name, "the name of
  the package in lowercase". The sparse protocol fetches each file by its own HTTP request and lists no folder. Cargo
  revalidates with `ETag` or `Last-Modified`. crates.io refuses names that differ only in case, or only by `-` and
  `_`, and "Windows special filenames like 'nul'".
- **Helm chart repositories** ([Helm 4.3.3 docs, "The Chart Repository Guide"](https://helm.sh/docs/topics/chart_repository/)).
  "A chart repository is an HTTP server that houses an index.yaml file and optionally some packaged charts". Any HTTP
  server that answers GET requests can serve one, GitHub Pages included. The index at a fixed name, with every other
  file named inside it, is the same shape as the index here.

All three put one fixed, well-known name at the root and derive every other path from a name the index or the
protocol already knows. None lists a folder. Both registries that face Windows and case-insensitive file systems
write paths in lower case, or escape case, and refuse Windows' reserved names.

## Pitfalls & regrets

- **A dot-led segment vanishes from the Pages site silently.** The archive step leaves it out and the deployment
  succeeds (finding 1). `include-hidden-files: true` would let it through, but it is new (v5.0.0, 2026-04-08), was
  the default behaviour in no release from v4.0.0 to v5.0.1, and does nothing for a Jekyll-built site or for tools
  that skip hidden folders. The rule keeps dots off the start of a segment, so no workflow setting is needed.
- **Two casings of one name.** GitHub Pages and Linux tell `Plan.json` from `plan.json`; Windows and macOS by default do not.
  Go's comment names this as the reason for its escape. Keys in lower case remove the case.
- **Windows reserved names inside a name.** `aux.json` and `nul.json` are reserved on Windows, extension and all.
  Go's check uses the part before the first dot for this reason.
- **A key resolved against an address with no trailing slash.** `new URL("a/b.json", "https://host/fixtures")` gives
  `https://host/a/b.json`, which drops `fixtures`. The address of the documents always ends in `/`, and a key never
  begins with `/`.
- **Caching hides a new revision.** A reader that reads the index again on a timer gets an earlier copy if the
  browser or a host's cache answers for it. Cargo's documentation warns registries behind a CDN of the same problem.
  Fetching with `cache: "no-cache"` makes the browser revalidate each time. The HTTP server on the machine sends
  `Cache-Control: no-cache` as well. How long GitHub Pages lets an answer be cached could not be checked here (see
  Gaps); `no-cache` on the reader's side does not depend on it.
- **A file URL compared as a string.** `file:/x` and `file:///x` name the same file, and percent-encoding varies.
  Turn a URL into a path with the runtime (`fileURLToPath`, `Path.of(URI)`) before comparing or opening.
- **`!` in an interactive shell.** Unquoted, bash takes `!.dashboards` as a history reference. The key is right; a
  person typing it into a shell quotes it.

## Recommendation for this repo

The contract fixes the following layout for every reader and writer of it:

1. **The index:** `index.json` at the root of the address. The address of the documents ends in `/` in every form: a
   folder, a site path such as the Pages site's fixtures, or the root of the HTTP server on the machine.
2. **A key** is `<owner>/<repository>/<path>`:
   - `<owner>`: the GitHub owner's login in lower case.
   - `<repository>`: the repository's name in lower case, with `!` before it when the name begins with `.`, `_` or
     `-`, or when its part before the first dot is a reserved Windows name. For example, `.dashboards` becomes
     `!.dashboards` and `aux` becomes `!aux`.
   - `<path>`: the data file's path in its repository, as the repository holds it, ending in the file's own name
     (`docs/plans/1-contract-and-dashboards-js/5-contract/plan.json`, `docs/plans/board.json`).
3. **Every segment** is ASCII lower-case letters, digits, `.`, `_` and `-`, with `!` only as the first character of
   the repository segment. A segment does not begin with `.`, `_` or `-`, does not end with `.`, and its part before
   the first dot is not `con`, `prn`, `aux`, `nul`, `com1`–`com9` or `lpt1`–`lpt9`. A key has at least three
   segments, no empty segment, no leading or trailing `/`, ends in `.json`, and is at most 160 characters long. That
   leaves 98 characters for the folder that holds the documents on Windows. The schema states this rule as a
   pattern, so a document with a bad key fails its schema.
4. **Making a key** is the writer's work (the desktop's reader of a machine's checkouts, unit 19). It takes the owner
   and the repository from the checkout's GitHub remote and the path from the data file's place in the checkout. A
   board whose path breaks the rule, or whose key another board already has, is left out of the index and named as a
   problem. It is never renamed by an escape. Copies of one board in several worktrees share its key, and the index
   names the newest. A board moved to another folder is a new key.
5. **Readers** never make or parse a key. They resolve it against the address of the index (`new URL(key, base)` in a
   browser), and take a repository's real name from the index's own fields. A data document is fetched whole, with
   `cache: "no-cache"`.
6. **Where a board is on the machine:** two absolute `file:` URLs per board, one for its data file and one for its
   HTML board, written by `url.pathToFileURL(…).href` in JavaScript and `Path.toUri()` on the JVM, and read back
   through the runtime rather than as strings. The fixtures carry file URLs of a made-up machine.
7. **Media types:** `application/json`, no `charset` parameter, for the index and for every data document. Files are
   UTF-8 with no byte order mark. The HTTP server on the machine sets `Content-Type`, `X-Content-Type-Options: nosniff`
   and `Cache-Control: no-cache` on every document it answers. The Pages workflow publishes with the action's defaults:
   the rule already keeps every key out of what those defaults drop.
8. **The revision** that the index gives each board is best taken from the bytes of its data documents (for example a
   SHA-256 in hexadecimal). It is then the same from every copy, on every host, and in the fixtures, which a time or a
   counter would not be.

**In Kotlin**, a key is a value class that checks its rule when it is made:
`@JvmInline value class DocumentKey private constructor(val value: String)`, with a companion
`fun parse(text: String): Result<DocumentKey>` and a serializer that decodes through it. A bad key is then a problem
of the document that holds it, returned in the `Result` of decoding the index, as the design's decoding asks. Value
classes may declare an `init` block, so the private constructor can also `require` the rule as an invariant for code
inside the module. Nothing more is called for. A key is not a path type, not a sealed family, and needs no operators.

**Why not the other options.**

- `board-index.json` would repeat what the document's schema name already says.
- An opaque key (a counter or a hash) is not the same across copies unless it is kept somewhere. A hash of the
  path is stable, but leaves the fixtures and every log unreadable, and the registries above chose readable paths
  for that reason.
- A bare `<repository>/<path>` collides for two owners' repositories of one name, a fork and its upstream among them.
- Dropping the leading dot, rather than escaping it, would merge `.github` and `github`.

## Load-bearing claims

1. `actions/upload-pages-artifact` v5.0.1 leaves dot-led names out of the site's archive by default.
   > "Include hidden files and directories (those starting with a dot) in the artifact. Excludes .git and .github
   > regardless." … `${{ inputs.include-hidden-files != 'true' && '--exclude=.[^/]*' || '' }}` (default `"false"`)

   [`action.yml` at v5.0.1](https://github.com/actions/upload-pages-artifact/blob/v5.0.1/action.yml), released
   2026-12-16. The same exclusion, unconditional, is in
   [v4.0.0](https://github.com/actions/upload-pages-artifact/blob/v4.0.0/action.yml) (2025-08-14):
   `--exclude=".[^/]*" \`.
2. Jekyll leaves out names beginning with `.`, `_`, `#` or `~`.
   > "Every file or directory beginning with the following characters: `.`, `_ `, `#` or `~`" … "will not be included in the `destination` folder."

   [jekyllrb.com/docs/structure](https://jekyllrb.com/docs/structure/), retrieved 2026-12-20.
3. GitHub Pages sets the media type from the extension, from mime-db.
   > "GitHub Pages supports more than 750 MIME types across thousands of file extensions. The list of supported MIME
   > types is generated from the mime-db project."

   [GitHub Docs, `creating-a-github-pages-site.md`](https://github.com/github/docs/blob/92b5c4d58ad626ce9babb7aef4e37f687f76f1ca/content/pages/getting-started-with-github-pages/creating-a-github-pages-site.md),
   commit `92b5c4d`, 2026-12-18.
4. GitHub Pages paths are case-sensitive.
   > "The name of the `index.html` file is case sensitive. For example, `Index.html` will not work."

   [GitHub Docs, `troubleshooting-404-errors-for-github-pages-sites.md`](https://github.com/github/docs/blob/92b5c4d58ad626ce9babb7aef4e37f687f76f1ca/content/pages/getting-started-with-github-pages/troubleshooting-404-errors-for-github-pages-sites.md),
   commit `92b5c4d`, 2026-12-18.
5. A repository's name is ASCII letters, digits, `.`, `-` and `_`, at most 100 characters.
   > "The repository name must not exceed 100 characters, and can only contain ASCII letters, digits, and the
   > characters `.`, `-`, and `_`."

   [GitHub Docs, `repo-name.md`](https://github.com/github/docs/blob/92b5c4d58ad626ce9babb7aef4e37f687f76f1ca/data/reusables/repositories/repo-name.md),
   commit `92b5c4d`, 2026-12-18.
6. An owner's name is at most 39 characters of letters, digits and hyphens.
   > "Max length: 39 characters." … "All characters must be either a hyphen (`-`) or alphanumeric."

   [`dead-claudia/github-limits`](https://github.com/dead-claudia/github-limits), retrieved 2026-12-08.
7. Windows reserves device names, with or without an extension.
   > "Do not use the following reserved names for the name of a file: CON, PRN, AUX, NUL, COM1, … LPT9 … Also avoid
   > these names followed immediately by an extension; for example, NUL.txt and NUL.tar.gz are both equivalent to
   > NUL."

   [Microsoft, "Naming Files, Paths, and Namespaces"](https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file),
   2024-08-28.
8. Windows names must not end with a space or a period, may begin with one, and ignore case.
   > "Do not end a file or directory name with a space or a period. … However, it is acceptable to specify a period
   > as the first character of a name." / "Do not assume case sensitivity. For example, consider the names OSCAR,
   > Oscar, and oscar to be the same"

   [Same source](https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file), 2024-08-28.
9. `MAX_PATH` is 260 characters with the terminating null, and lifting it needs both a registry value and the
   program's manifest.
   > "the maximum length for a path is MAX_PATH, which is defined as 260 characters." / "To enable the new long path
   > behavior per application, two conditions must be met. A registry value must be set, and the application
   > manifest must include the `longPathAware` element."

   [Microsoft, "Maximum Path Length Limitation"](https://learn.microsoft.com/en-us/windows/win32/fileio/maximum-file-path-limitation),
   2024-07-16.
10. `!` may stand in a URL path segment unencoded.
    > `sub-delims  = "!" / "$" / "&" / "'" / "(" / ")" / "*" / "+" / "," / ";" / "="` and
    > `pchar = unreserved / pct-encoded / sub-delims / ":" / "@"`

    [RFC 3986](https://www.rfc-editor.org/rfc/rfc3986), sections 2.2 and 3.3.
11. The Go module proxy protocol is meant to be served from static files on case-insensitive file systems, escapes
    case with `!`, and refuses dot-led, dot-ended and Windows-reserved elements.
    > "we want the proxy protocol to be possible to serve from a tree of static files (which might be stored on a
    > case-insensitive file system), the proxy protocol must never require two different casings of a URL path
    > either." / "The safe escaped form is to replace every uppercase letter with an exclamation mark followed by the
    > letter's lowercase equivalent." / `return fmt.Errorf("leading dot in path element")`

    [`golang/mod` `module/module.go`](https://github.com/golang/mod/blob/f7327ef01283f41ade643437bc8f16d4a9655084/module/module.go),
    commit `f7327ef`, 2026-12-14 (package comment, `checkElem`, `badWindowsNames`).
12. Cargo's index has one fixed file at its root, fetched first, and names each file in lower case.
    > "The root of the index contains a file named `config.json` which contains JSON information used by Cargo for
    > accessing the registry." / "Cargo will attempt to fetch the `config.json` file before fetching any other
    > files." / "the filename is the name of the package in lowercase."

    [Cargo Book, "Registry Index"](https://doc.rust-lang.org/cargo/reference/registry-index.html), retrieved
    2026-12-19.
13. A Helm chart repository is an HTTP server with an `index.yaml`.
    > "A chart repository is an HTTP server that houses an index.yaml file and optionally some packaged charts."

    [Helm docs 4.3.3, "The Chart Repository Guide"](https://helm.sh/docs/topics/chart_repository/), retrieved
    2026-12-20.
14. JSON's media type has no `charset`, and networked JSON is UTF-8 without a byte order mark.
    > "No 'charset' parameter is defined for this registration. Adding one really has no effect on compliant
    > recipients." / "Implementations MUST NOT add a byte order mark (U+FEFF) to the beginning of a
    > networked-transmitted JSON text."

    [RFC 8259](https://www.rfc-editor.org/rfc/rfc8259), sections 11 and 8.1.
15. A Windows absolute path has a standard `file:` URL form.
    > "URIs of the form 'file:///c:/path/to/file' are already supported by the 'path-absolute' rule."

    [RFC 8089](https://www.rfc-editor.org/rfc/rfc8089), appendix E.2.
16. Kotlin value classes may have an `init` block and hold one property.
    > "they are allowed to declare properties and functions, have an `init` block and secondary constructors" /
    > "An inline class must have a single property initialized in the primary constructor."

    [Kotlin docs, "Inline value classes"](https://kotlinlang.org/docs/inline-classes.html), built 2026-12-19.

## Gaps

- **GitHub Pages' headers were not observed.** This machine's network reaches no `github.io` host, so the
  `Content-Type` GitHub Pages sends for `.json` (mime-db gives `application/json`), whether it adds `charset=utf-8`, and its
  `Cache-Control` lifetime are taken from documentation and mime-db, not from an answer. The recommendation holds
  either way, because the reader asks with `cache: "no-cache"` and ignores a `charset` parameter. Unit 20 can confirm
  the headers on the first deployment.
- **GitHub repository and owner names are taken to be unique regardless of case.** No GitHub documentation found
  says so outright. If two repositories of one owner could differ only in case, lower-casing would give them one key.
  The rule that a key another board already has is left out and named covers that case without a wrong answer.
- **Whether GitHub accepts a repository name that ends in `.`** was not established. Such a name would break the
  rule's trailing-dot check, and its boards would be left out and named rather than escaped.
- **Checkouts with no GitHub remote** (a local repository, another host) have no owner to put in a key. Unit 19
  decides whether they are left out. A later first segment that names a host would not collide with today's keys,
  because a GitHub owner's name holds no dot.
- **The 160-character cap is a judgement**, sized from Windows' 260-character limit and the 93 characters of this
  repository's longest plan key today. No source sets it. A smaller cap would shut out real boards. A larger one
  leaves less room for the folder that holds the documents on Windows.
- **Windows 11's narrowing of the reserved-name rule** (whether `nul.txt` still means `NUL`) was not checked. The rule
  keeps the documented behaviour, which is the stricter one.
