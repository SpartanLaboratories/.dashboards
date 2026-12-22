# Does Microsoft's documentation list `COM0` and `LPT0` as reserved file names?

## 1. Question

Does Microsoft's documentation of the file names Windows reserves list `COM0` and `LPT0`, so that the key rule of
[`contract/README.md`](../../../../../contract/README.md#the-documents-under-one-address) and the `documentKey` pattern
of `board-elements/1` and `board-index/1` (`com[1-9]` and `lpt[1-9]` today) must refuse them too? The outcome follows
the documentation as it stands, and nothing else. A key is lower-case ASCII, so the superscript forms the page lists
(`COM¹`, `COM²`, `COM³`, `LPT¹`, `LPT²`, `LPT³`) cannot stand in one.

## 2. Bottom line

- **No. The documentation, read on 2026-12-22, does not list `COM0` or `LPT0` as reserved.** The page "Naming Files,
  Paths, and Namespaces" lists `CON, PRN, AUX, NUL, COM1` to `COM9`, `COM¹ COM² COM³`, `LPT1` to `LPT9` and
  `LPT¹ LPT² LPT³`, and no `COM0` or `LPT0`. The key rule, both `documentKey` patterns and the refused keys stay as they
  are; nothing changes.
- **The page listed them for two and a half years, and Microsoft took them out as an error.** A change of 2022-11-23
  put `COM0` and `LPT0` into the list; a change merged 2025-04-11, "Fix COM0 and LPT0 incorrectly listed as reserved",
  took them out again, with the note that Microsoft "confirmed internally that there is no indication that COM0 and LPT0
  are intended to be reserved". The contract's reading of 2026-12-20 is therefore the current text, not a stale one.
- **The one place `COM0` still appears on the page is not a reserved name.** The NT-namespace section says that
  `COM0` and `COM1` under `Global??` "are simply symlinks to Serial0 and Serial1": an example of a device link, in a
  paragraph about how drivers make device objects visible. The same page says, of what `CreateFile` opens by the bare
  name, that "COM1–COM9 are part of the reserved names in the NT namespace".
- **No other Microsoft page found lists them.** The `CreateFile` reference, the .NET page on Windows path formats and
  the page on the MS-DOS device names name `COM1`, `LPT1` or `CON` at most, and none names `COM0` or `LPT0`.
- **Other systems that guard against the reserved names refuse `1` to `9` only**: Go 1.25.0, CPython 3.13.0 and Git
  for Windows 2.47.0.

## 3. Findings

### F1. The page's text on reserved names

**Evidence tier:** established (Microsoft's own documentation, and its public source repository agrees with the
published page).
**Applies to:** the page as published and fetched on 2026-12-22; source file at the `docs` branch of
`MicrosoftDocs/win32` (commit `63e70903d18b0637e62ffab6656c4a388ef0f2ce` and later).
**Sources:** [published page](https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file);
[source file](https://github.com/MicrosoftDocs/win32/blob/docs/desktop-src/FileIO/naming-a-file.md).

Under "Naming Conventions", the bullet reads, verbatim:

> Do not use the following reserved names for the name of a file:
>
> CON, PRN, AUX, NUL, COM1, COM2, COM3, COM4, COM5, COM6, COM7, COM8, COM9, COM¹, COM², COM³, LPT1, LPT2, LPT3, LPT4,
> LPT5, LPT6, LPT7, LPT8, LPT9, LPT¹, LPT², and LPT³. Also avoid these names followed immediately by an extension; for
> example, NUL.txt and NUL.tar.gz are both equivalent to NUL. For more information, see Namespaces.
>
> Note: Windows recognizes the 8-bit ISO/IEC 8859-1 superscript digits ¹, ², and ³ as digits and treats them as valid
> parts of COM# and LPT# device names, making them reserved in every directory. For example, `echo test > COM¹` fails
> to create a file.

The key rule refuses the same list for its ASCII part: `con`, `prn`, `aux`, `nul`, `com1`-`com9`, `lpt1`-`lpt9`, also
before an extension.

**Dates the page gives.** The page's HTML has `ms.date` `2024-08-28T00:00:00Z`, and the "Last updated on" line at its
foot reads `2024-08-28` (its `datetime` attribute is `2024-08-28T08:00:00.000Z`). Its `updated_at` metadata, which the
page's markdown rendering also carries, is `2025-04-11T20:55:00Z`. The two differ because the 2025 change edited the
body without moving `ms.date`. The contract's "last updated 2024-08-28" is the date the page shows; the text read on
2026-12-20 and on 2026-12-22 is the text of 2025-04-11.

### F2. Where `COM0` and `LPT0` occur on the page, and in what sense

**Evidence tier:** established. **Applies to:** same fetch. **Source:** the page above.

`LPT0` occurs nowhere on the page. `COM0` occurs exactly once, in the "NT Namespaces" subsection, verbatim:

> To make these device objects accessible by Windows applications, the device drivers create a symbolic link (symlink)
> in the Win32 namespace, "Global??", to their respective device objects. For example, COM0 and COM1 under the
> "Global??" subdirectory are simply symlinks to Serial0 and Serial1, "C:" is a symlink to HarddiskVolume1,
> "Physicaldrive0" is a symlink to DR0, and so on.

That is an illustration of symbolic links in the object manager's `Global??` directory, listed beside `C:` and
`Physicaldrive0`, which nobody reads as reserved file names. It is not a statement about file names. The paragraph on
`CreateFile` in "Win32 Device Namespaces" gives the reserved range of the bare names:

> For example, if you want to open the system's serial communications port 1, you can use "COM1" in the call to the
> CreateFile function. This works because COM1–COM9 are part of the reserved names in the NT namespace, although using
> the "\\.\" prefix will also work with these device names.

### F3. The page listed `COM0` and `LPT0` from 2022 to 2025, and the listing was reverted as an error

**Evidence tier:** established (Microsoft's source repository, a merged pull request by a Microsoft engineer, and the
published page agree). **Applies to:** history of the source file up to 2025-04-11.
**Sources:** [PR 2008](https://github.com/MicrosoftDocs/win32/pull/2008) (merged 2025-04-11),
[PR 1415](https://github.com/MicrosoftDocs/win32/pull/1415) (merged 2022-11-28),
[PR 1731](https://github.com/MicrosoftDocs/win32/pull/1731) (merged 2023-10-30),
[golang/go#67245](https://github.com/golang/go/issues/67245).

| Date of the change | Change | `COM0` and `LPT0` in the list |
| --- | --- | --- |
| 2022-11-23 (PR 1415, by an outside contributor) | "Added 2 other unsupported file name to the list" | added |
| 2023-10-23 (PR 1731) | superscript forms added; its message says "COM0 and LPT0 are in practice treated as normal file names, contrary to documentation", as quoted in the Go issue | kept |
| 2025-04-09 (PR 2008, by a Microsoft engineer; merged 2025-04-11) | "Fix COM0 and LPT0 incorrectly listed as reserved" | removed |

The body of PR 2008 reads: "Revert https://github.com/MicrosoftDocs/win32/pull/1415 / Noticed through
https://github.com/golang/go/issues/67245 / Confirmed internally that there is no indication that COM0 and LPT0 are
intended to be reserved." Its author added: "it's only a revert of a disputed change. If evidence for the change is
found, it can be reapplied."

The page listed them between 2022-11-23 and 2025-04-11; the page read on 2026-12-20 and 2026-12-22 does not. The Go
issue closes with: "The docs have been updated. COM0 and
LPT0 are not reserved".

### F4. Other Microsoft pages

**Evidence tier:** common practice of the documentation set (no page found that contradicts F1); read on 2026-12-22.

- **`CreateFile` reference** ([source](https://github.com/MicrosoftDocs/sdk-api/blob/docs/sdk-api-src/content/fileapi/nf-fileapi-createfilea.md)):
  mentions `COM1` as the example serial port and `"\\.\COM10"` for ports above 9, and the console names `CON`,
  `CONIN$`, `CONOUT$`; no `COM0` and no `LPT0` anywhere in it.
- **[.NET: File path formats on Windows systems](https://learn.microsoft.com/en-us/dotnet/standard/io/file-path-formats)**
  (`updated_at` 2026-08-04): "If the path is a legacy DOS device such as `CON`, `COM1`, or `LPT1`, it is converted
  into a device path by prepending `\\.\`". No `COM0` and no `LPT0`. It adds that "Prior to Windows 11, a path that
  begins with a legacy device name is always interpreted as a legacy device", and that this "no longer applies with
  Windows 11": a name with an extension, `CON.TXT`, is no longer a device from Windows 11 on. The key rule still refuses
  such a key, as the Win32 page still asks (F1).
- **The page in other locales**: the Polish copy (`pl-pl`, `updated_at` 2026-12-04) has `COM0` once, in the same
  symlink sentence as F2, and not in its list; so a search engine's summary that says it lists `COM0` and `LPT0` is
  wrong (read directly, not through the summary).
- **[Azure DevOps naming restrictions](https://learn.microsoft.com/en-us/azure/devops/organizations/settings/naming-restrictions)**,
  **[BizTalk File adapter restrictions](https://learn.microsoft.com/en-us/biztalk/core/restrictions-when-configuring-the-file-adapter)**,
  **[FAT, HPFS and NTFS overview](https://learn.microsoft.com/en-us/troubleshoot/windows-client/backup-and-storage/fat-hpfs-and-ntfs-file-systems)**
  and **[Visual Basic error 52](https://learn.microsoft.com/en-us/office/vba/Language/Reference/user-interface-help/bad-file-name-or-number-error-52)**:
  fetched, none contains `COM0` or `LPT0`. The Visual Basic and BizTalk pages are older, shorter lists of the same
  names (the FAT overview omits `COM5` to `COM9`, for one), so a key rule that refuses the longer list also refuses
  theirs.

No Microsoft page found lists `COM0` or `LPT0` as reserved, so there is nothing to weigh against F1.

### F5. What Windows does with `COM0` and `LPT0` today

**Evidence tier:** Microsoft: the pull request's statement in F3 (one source, but Microsoft's own, from an engineer who
checked with the owners of the area). Secondary, as context only: the maintainers' reports in the Go issue. Nothing was
tested on this machine, as nothing was to be created or tested here.

Microsoft's primary sources say that the `1` to `9` names are what the bare-name device lookup serves (F2) and that no
indication was found that `COM0` and `LPT0` are meant to be reserved (F3). Secondary: in
[golang/go#67245](https://github.com/golang/go/issues/67245), two Go maintainers wrote, of the names, "empirically
these names are available for use on the Windows versions I've tested" (the issue's author, 2024-05) and "they're
empirically available for use and I can't imagine Microsoft with their admirable commitment to backwards compatibility
changing that at this point" (2024-05-31). That agrees with the revert; it is not itself the documentation.

## 4. How comparable projects do it

All three refuse `1` to `9` and not `0`, and none cites `COM0` or `LPT0` as reserved.

- **Go 1.25.0**, `isReservedBaseName` in
  [`internal/filepathlite/path_windows.go`](https://github.com/golang/go/blob/go1.25.0/src/internal/filepathlite/path_windows.go):
  `case "COM", "LPT": if len(name) == 4 && '1' <= name[3] && name[3] <= '9' { return true }`, then the superscripts
  `"\u00b2", "\u00b3", "\u00b9"`, and `CONIN$`/`CONOUT$`. Its comment sends the reader to the same Microsoft page. The
  `0` was in question in issue 67245 (opened 2024-05-07) and the standard library kept `1`-`9` throughout.
- **CPython 3.13.0**, `ntpath._reserved_names` in
  [`Lib/ntpath.py`](https://github.com/python/cpython/blob/v3.13.0/Lib/ntpath.py):
  `{f'COM{c}' for c in '123456789\xb9\xb2\xb3'}` and the same for `LPT`, beside `CON PRN AUX NUL CONIN$ CONOUT$`;
  `ntpath.isreserved` compares the part before the first dot, case-insensitively.
- **Git for Windows 2.47.0.windows.1**, the path validator in
  [`compat/mingw.c`](https://github.com/git-for-windows/git/blob/v2.47.0.windows.1/compat/mingw.c): after `COM`, `if (c
  < '1' || c > '9') goto not_a_reserved_name;`, so `COM0` is not refused, and `AUX`, `CON`, `NUL`, `PRN`, `LPT1`-`LPT9`
  are.

The rule in `contract/README.md` (the part before the first dot, case-insensitively, `con prn aux nul com1-com9
lpt1-lpt9`) is the same rule as CPython's and Git's, less the characters a lower-case key cannot hold.

## 5. Pitfalls and regrets

- **A page that is edited can flip.** The list gained `COM0` and `LPT0` in 2022 and lost them in 2025 with no change in
  what Windows does. Go's maintainers reached for the page as the authority, found it contradicted by the system, and
  held to the system's behaviour while the page was wrong. A rule that tracks the page should say which reading it
  tracks and when it was read, so that a later edit has a date to be compared against. The contract's rule already
  carries the date of its reading.
- **A search engine's summary is no reading.** A summary of this page said a translated copy lists `COM0` and `LPT0`;
  the copy does not. The page, or its source file, has to be read.
- **Do not widen "to be safe".** A key `com0` or `lpt0` is a valid, documented-as-unreserved file name; refusing it
  costs keys that nothing else refuses, in a rule that is a published part of the contract and so hard to loosen later,
  for a name Windows treats as an ordinary file.

## 6. Recommendation for this repository

Change nothing: keep the key rule's list at `con`, `prn`, `aux`, `nul`, `com1` to `com9` and `lpt1` to `lpt9`, keep
`com[1-9]` and `lpt[1-9]` in both `documentKey` patterns, and add no refused key for `com0` or `lpt0`. The documentation
lists neither (F1), the one `COM0` on the page is a device-link example (F2), Microsoft reverted the one listing there
had been as an error (F3), no other Microsoft page contradicts it (F4), and Go, CPython and Git for Windows draw the line
at the same place (section 4). The only edit this answer could bring is to the record of the reading: where
`contract/README.md` or the contract's plan cites the page, the date read can be moved to 2026-12-22, and the page's
`updated_at` of 2025-04-11 added next to the "last updated 2024-08-28" the page shows, so that the dated reading and the
page's two dates are not confused later.

If the page lists `COM0` or `LPT0` again, one change then carries the key rule, both patterns' `com[0-9]` and `lpt[0-9]`
and a refused key for each.

## 7. Load-bearing claims

1. **The published list of reserved file names has no `COM0` and no `LPT0`.** Quote: "CON, PRN, AUX, NUL, COM1, COM2,
   COM3, COM4, COM5, COM6, COM7, COM8, COM9, COM¹, COM², COM³, LPT1, LPT2, LPT3, LPT4, LPT5, LPT6, LPT7, LPT8, LPT9,
   LPT¹, LPT², and LPT³." Source: <https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file>, fetched
   2026-12-22; `ms.date` and "Last updated on" 2024-08-28, `updated_at` 2025-04-11T20:55:00Z.
2. **The source file of the page has the same list**, and its history shows the listing's removal. Quote (the file's
   line, `docs` branch, commit `63e70903d18b0637e62ffab6656c4a388ef0f2ce`): "CON, PRN, AUX, NUL, COM1, COM2, COM3, COM4,
   COM5, COM6, COM7, COM8, COM9, COM¹, COM², COM³, LPT1, LPT2, LPT3, LPT4, LPT5, LPT6, LPT7, LPT8, LPT9, LPT¹, LPT², and
   LPT³." Source: <https://github.com/MicrosoftDocs/win32/blob/docs/desktop-src/FileIO/naming-a-file.md>; the commit is
   dated 2025-04-09 and merged by PR 2008 on 2025-04-11.
3. **The one occurrence of `COM0` is an example of device symlinks.** Quote: "For example, COM0 and COM1 under the
   "Global??" subdirectory are simply symlinks to Serial0 and Serial1, "C:" is a symlink to HarddiskVolume1,
   "Physicaldrive0" is a symlink to DR0, and so on." Source: the page of claim 1, subsection "NT Namespaces", fetched
   2026-12-22.
4. **The bare-name device range the page gives is `COM1` to `COM9`.** Quote: "This works because COM1–COM9 are part of
   the reserved names in the NT namespace, although using the "\\.\" prefix will also work with these device names."
   Source: the page of claim 1, subsection "Win32 Device Namespaces", fetched 2026-12-22.
5. **Microsoft removed `COM0` and `LPT0` from the list as incorrectly listed.** Quote: "Confirmed internally that there
   is no indication that COM0 and LPT0 are intended to be reserved." Source: PR body of
   <https://github.com/MicrosoftDocs/win32/pull/2008>, title "Fix COM0 and LPT0 incorrectly listed as reserved", merged
   2025-04-11 by `MicrosoftDocs/win32`.
6. **The names were added by an outside contributor's change of 2022.** Quote (the Go issue's account of it): "True,
   LPT0 and COM0 were added two years ago (by a non-Microsoft contributor)". Source:
   <https://github.com/golang/go/issues/67245>, comment of 2024-05-12; confirmed by the commit list of
   `desktop-src/FileIO/naming-a-file.md`, commit `2274ec1c1` of 2022-11-23, "Added 2 other unsupported file name to the
   list".
7. **The .NET documentation names legacy devices without `COM0` or `LPT0`.** Quote: "If the path is a legacy DOS device
   such as `CON`, `COM1`, or `LPT1`, it is converted into a device path by prepending `\\.\` and returned." Source:
   <https://learn.microsoft.com/en-us/dotnet/standard/io/file-path-formats>, `updated_at` 2026-08-04, fetched
   2026-12-22.
8. **Go refuses `COM` and `LPT` followed by `1` to `9` and the superscripts, not `0`.** Quote:
   `if len(name) == 4 && '1' <= name[3] && name[3] <= '9' {`. Source: `isReservedBaseName` in
   <https://github.com/golang/go/blob/go1.25.0/src/internal/filepathlite/path_windows.go>, tag `go1.25.0`.
9. **CPython refuses the same.** Quote: "{f'COM{c}' for c in '123456789\xb9\xb2\xb3'} |". Source: `_reserved_names` in
   <https://github.com/python/cpython/blob/v3.13.0/Lib/ntpath.py>, tag `v3.13.0`.
10. **Git for Windows refuses the same.** Quote: "if (c < '1' || c > '9') goto not_a_reserved_name;" (written across two
    lines in the source). Source: <https://github.com/git-for-windows/git/blob/v2.47.0.windows.1/compat/mingw.c>, tag
    `v2.47.0.windows.1`, the `/* COM1 ... COM9 */` branch.

## 8. Gaps

- **Nothing was run on Windows.** What the system does with a file named `COM0` or `LPT0` rests on Microsoft's pull-request
  statement (F3) and the Go maintainers' reports (F5, secondary); no file was created or tested on this machine.
  The recommendation does not depend on it, because the binding source is the documentation.
- **The "internal confirmation" in PR 2008 cannot be checked.** Only its author's statement is public; the email thread it
  names ("Are COM0 and LPT0 reserved names?") is not. The published page, which is what binds, does not depend on it.
- **Only the English page and the Polish copy were compared for the list.** The other locales were not read; they are
  machine- or hand-translated copies of the English source and lag it (the Polish copy shows `ms.date` 2024-08-28).
- **No old Microsoft documentation outside the Win32 page** (the MSDN-era Knowledge Base articles on `CON`, `AUX`) was
  searched for `COM0`; none turned up in the pages above.
