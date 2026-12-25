// One-line problem and fix for each merged PR, paraphrased from the PR's own
// description on GitHub. Keys are "<owner>/<repo>#<number>".

export type PrKind =
  | 'Concurrency'
  | 'Memory safety'
  | 'Undefined behaviour'
  | 'Correctness'
  | 'Build & CI'
  | 'Testing'
  | 'Feature'
  | 'Docs'

export interface PrDetail {
  kind: PrKind
  problem: string
  fix: string
}

export const prDetails: Record<string, PrDetail> = {
  // ng-log
  'ng-log/ng-log#37': {
    kind: 'Concurrency',
    problem:
      'EnableLogCleaner() and DisableLogCleaner() wrote a plain bool that every logging thread read concurrently: a data race, and so undefined behaviour. The cleaner also scanned log directories on the logging path.',
    fix: 'The cleaner now runs on its own thread, woken by a condition variable. Logging threads touch cleaner state only when they create a log file, under the cleaner’s mutex, and directory scans never block them.',
  },
  'ng-log/ng-log#38': {
    kind: 'Correctness',
    problem:
      'The log file header always advertised the default line format, even when the application had installed its own prefix formatter.',
    fix: 'Write the format line only when no custom prefix formatter is installed.',
  },
  'ng-log/ng-log#36': {
    kind: 'Correctness',
    problem:
      'On Windows, paths were converted with locale-dependent mbstowcs/wcstombs, so log directories with non-ASCII names were mangled and the log cleaner silently removed nothing.',
    fix: 'Convert with MultiByteToWideChar/WideCharToMultiByte on CP_ACP, which is locale-independent and matches the APIs that create the log files.',
  },
  'ng-log/ng-log#45': {
    kind: 'Correctness',
    problem:
      'After the glog → ng-log rename, signal dumps on Linux guarded the thread id behind a macro that no longer existed, so crash dumps lost the LWP field.',
    fix: 'Use NGLOG_OS_LINUX so the kernel thread id is printed again.',
  },
  'ng-log/ng-log#47': {
    kind: 'Build & CI',
    problem:
      'The installed CMake package config referenced an undefined glog variable in its version-check message, printing “CMake >= required” with no version.',
    fix: 'Reference ng-log_CMake_VERSION, the variable the check actually uses.',
  },
  'ng-log/ng-log#46': {
    kind: 'Docs',
    problem: 'Typos in code comments and in the flags documentation.',
    fix: 'Corrected them; comments and docs only, no functional change.',
  },
  'ng-log/ng-log#44': {
    kind: 'Correctness',
    problem:
      'LogMessageTime::gmtoffset() returns seconds but was computed in whole hours, so offsets such as India’s +05:30 were reported as +05:00.',
    fix: 'Compute the offset directly in std::chrono::seconds.',
  },
  'ng-log/ng-log#48': {
    kind: 'Correctness',
    problem:
      'An oversized --max_log_size was collapsed to the 1 MB minimum: the opposite of what the user asked for.',
    fix: 'Cap oversized values at 4095 MB, the largest that still fits after the MB-to-bytes shift, and keep the 0 → 1 override.',
  },
  'ng-log/ng-log#52': {
    kind: 'Undefined behaviour',
    problem:
      'A test helper passed a possibly negative char to isdigit(), which is undefined behaviour, and its strchr() check accepted a string starting with NUL.',
    fix: 'Cast to unsigned char before isdigit() and reject NUL explicitly.',
  },
  'ng-log/ng-log#51': {
    kind: 'Testing',
    problem:
      'A test-utility diagnostic could never fire: std::map::at() threw before the CHECK that should have explained the misuse.',
    fix: 'Look the stream up with find() and CHECK the result with a per-stream message.',
  },
  'ng-log/ng-log#35': {
    kind: 'Correctness',
    problem:
      'With --logtostdout, messages could sit in stdout’s buffer even when buffering was disabled with --logbuflevel=-1.',
    fix: 'Flush stdout under the same severity condition that file logging uses.',
  },
  'ng-log/ng-log#61': {
    kind: 'Correctness',
    problem:
      'The internal Itanium demangler rejected three constructs that GCC and Clang emit, so the affected frames appeared mangled in failure stack traces.',
    fix: 'Accept the C4/C5/D4/D5 structor variants, an omitted default-argument parameter number, and std-qualified unresolved types.',
  },
  'ng-log/ng-log#63': {
    kind: 'Correctness',
    problem:
      'Both stack dumps, from LOG(FATAL) and from the failure signal handler, stopped at 32 frames without saying so, so a deep trace looked complete while its outer frames were missing.',
    fix: 'Capture one frame more than is printed and, when it exists, end the trace with an “omitted” marker, written async-signal-safely in the signal handler.',
  },

  // google/benchmark
  'google/benchmark#2265': {
    kind: 'Memory safety',
    problem:
      'CreateDefaultDisplayReporter() cached an owning pointer in a function-local static, so a second run was handed a dangling reporter: a heap use-after-free.',
    fix: 'Return std::unique_ptr and drop the static. Every call gets a fresh reporter, and the bug can no longer be expressed in the type.',
  },
  'google/benchmark#2245': {
    kind: 'Correctness',
    problem:
      '--benchmark_list_tests ignored --benchmark_format and always printed plain names, which made the list awkward for tooling to consume.',
    fix: 'Add a virtual BenchmarkReporter::List() with JSON and CSV implementations; console output is unchanged.',
  },
  'google/benchmark#2276': {
    kind: 'Correctness',
    problem:
      'The MemoryManager window opened before setup and closed after teardown, so fixture allocations were counted against the benchmark.',
    fix: 'Bracket only the measured run, the region the timers already cover, and add a regression test.',
  },
  'google/benchmark#2264': {
    kind: 'Undefined behaviour',
    problem:
      'A cache-line static_assert used offsetof() on a non-standard-layout type, which is undefined behaviour and breaks -Werror builds on newer Clang.',
    fix: 'Replace it with a well-defined runtime check and remove the warning-suppression pragmas.',
  },
  'google/benchmark#2275': {
    kind: 'Concurrency',
    problem:
      'The thread-safety annotations in mutex.h were never enabled, so builds with -Wthread-safety (Bazel on macOS, for example) failed under -Werror.',
    fix: 'Enable them whenever the compiler supports the capability attribute.',
  },
  'google/benchmark#2274': {
    kind: 'Correctness',
    problem:
      'In release builds, calling PauseTiming() or ResumeTiming() outside the benchmark loop added an absolute clock reading to every run’s time.',
    fix: 'Report the misuse as a benchmark error in every build configuration instead.',
  },
  'google/benchmark#2291': {
    kind: 'Correctness',
    problem:
      'DoNotOptimize bound its argument as an asm output operand, so GCC and Clang both refused to compile it for a type with a const data member.',
    fix: 'Add a small trait that routes non-writable types to an asm input operand, keeping the memory clobber so the optimisation barrier is unchanged.',
  },

  // D2MOO
  'ThePhrozenKeep/D2MOO#228': {
    kind: 'Correctness',
    problem:
      'In ACT1Q2_Callback03_ChangedLevel, a second state check could never trigger, because the first branch had already updated the state.',
    fix: 'Capture the comparison in a local before the state changes, matching the original game.',
  },
  'ThePhrozenKeep/D2MOO#234': {
    kind: 'Build & CI',
    problem: 'CI had been failing since the VS 2026 runner image broke the clang-tidy setup.',
    fix: 'Fix the chain of CI failures one step at a time, starting with a .clang-tidy key the new version rejects.',
  },
  'ThePhrozenKeep/D2MOO#232': {
    kind: 'Correctness',
    problem: 'Quest log flags were OR’d in, while the original game writes the low byte outright.',
    fix: 'Mask and set the low byte, matching the original’s byte-wide write.',
  },
  'ThePhrozenKeep/D2MOO#238': {
    kind: 'Correctness',
    problem:
      'PLRSAVE2_CheckPlayerFlags masked after shifting, so character progression always read as 0 and the difficulty gates stayed locked.',
    fix: 'Mask first, then shift, as the save code already does elsewhere.',
  },
  'ThePhrozenKeep/D2MOO#236': {
    kind: 'Correctness',
    problem:
      'ACT1Q4_SetMonolithOrder advanced its counter on every roll, so a collision left a monolith without a class.',
    fix: 'Advance only when a stone is placed, matching the original loop.',
  },
  'ThePhrozenKeep/D2MOO#237': {
    kind: 'Correctness',
    problem:
      'Offset 0x20 of D2GameStrc was typed as a bare uint32_t, although every callback that touches it takes a D2ClientInfoStrc** — one of them was declared with the wrong pointer type.',
    fix: 'Type the slot as D2ClientInfoStrc*, align the odd callback with its four siblings and rename the creator to FnCreateClientInfo. The 32-bit layout is unchanged.',
  },
  'ThePhrozenKeep/D2MOO#239': {
    kind: 'Correctness',
    problem:
      'Both item ids in the “put a scroll into a book” packet come from the client; on a scroll/book mismatch the server asserted and called exit(-1), so one bad packet took the whole game server down.',
    fix: 'Reject the mismatch like the function’s other invalid-input cases, returning an error to the packet handler. The original behaviour stays behind NO_BUG_FIX.',
  },
  'ThePhrozenKeep/D2MOO#240': {
    kind: 'Memory safety',
    problem:
      'The debugger’s UTF-8 name buffer was sized at exactly 3 bytes per character: one-character names came back empty, CJK names lost their last character, and an empty string wrote a terminator through a null pointer. The unit spawner also had no way to pick a row by id.',
    fix: 'Give the buffer 3 spare bytes so it is never empty, and add “<id>: <name>” labels plus a clamped id input to the monster spawners.',
  },
  'ThePhrozenKeep/D2MOO#460': {
    kind: 'Correctness',
    problem:
      'UNITS_CanAnimModeUseVelocityModifier was annotated with the 1.13c address of a different function, UNITS_CanAnimModeUseAttackRate.',
    fix: 'Point it at D2Common.0x6FD80C70, the RVA from the issue rebased on the 1.13c D2Common base the neighbouring functions use.',
  },

  // grafana-pathfinder-app
  'grafana/grafana-pathfinder-app#1687': {
    kind: 'Correctness',
    problem:
      'The App Platform write descriptor never included the validated manifest, so packages authored as learning paths were published as flat guides.',
    fix: 'Project the manifest into spec.manifest, and drop a spec.type field the CRD does not declare.',
  },
  'grafana/grafana-pathfinder-app#1692': {
    kind: 'Correctness',
    problem:
      'A guide opened from inside a learning path never got its alignment prompt, because its starting location was shadowed.',
    fix: 'Read the starting location from the manifests in priority order and use the first declared value.',
  },
  'grafana/grafana-pathfinder-app#1686': {
    kind: 'Correctness',
    problem:
      'Block-editor saves were stamped with schema version 1.0 while the editor emits 1.1.0.',
    fix: 'Fall back to the editor’s current schema version constant.',
  },
  'grafana/grafana-pathfinder-app#1995': {
    kind: 'Testing',
    problem:
      'Three minimizedSidebar test ids were left behind after the component that used them was deleted.',
    fix: 'Remove the dead constants after confirming nothing on main still references them.',
  },
  'grafana/grafana-pathfinder-app#2054': {
    kind: 'Correctness',
    problem:
      'Path progress filtered each candidate storage key on its own, so a long bundled id kept one key shape and lost the other; a record stored under the dropped shape was never found and scored 0%, dragging down the path’s average.',
    fix: 'Make the check all-or-nothing: a member whose keys would be rewritten resolves as unresolved and is left out of the mean, with tests through both the id and url branches.',
  },
  'grafana/grafana-pathfinder-app#2081': {
    kind: 'Correctness',
    problem:
      'Where navigator.clipboard is undefined, such as plain-HTTP origins, writeText threw synchronously, so the chained error handling never ran and copy buttons silently did nothing.',
    fix: 'Route every copy through one helper that reports success or failure, falls back to execCommand inside focus-trapped modals, and is guarded by a test against new direct clipboard calls.',
  },
  'grafana/grafana-pathfinder-app#2268': {
    kind: 'Correctness',
    problem:
      'The element picker cleaned dynamic attributes after its uniqueness check, so a saved selector could stop matching the element that was picked.',
    fix: 'Re-check the selector after cleaning and keep the uncleaned one if it is no longer unique; the hover preview now shows the selector a click would record.',
  },
  'grafana/grafana-pathfinder-app#2495': {
    kind: 'Correctness',
    problem:
      'When the reader performed the last guided action themselves, the guided box stayed on screen in a “done” state until they pressed Close.',
    fix: 'Dismiss the box as soon as a DOM action completes the final step; Skip and a final no-op step still keep the close-only done box.',
  },
  'grafana/grafana-pathfinder-app#2496': {
    kind: 'Docs',
    problem:
      'The AI authoring design doc still said the Assistant tools were gated on a retired CAP aggregation toggle.',
    fix: 'Name the current pathfinderbackend.ext.grafana.app group and toggle, and add a dated note marking the old spike record as historical.',
  },
  'grafana/grafana-pathfinder-app#2497': {
    kind: 'Correctness',
    problem:
      'The guide index declared a “degraded” denominator source that no code path could ever publish.',
    fix: 'Narrow the type to the one source the content renderer produces and move the round-trip test onto it; counting and publishing are unchanged.',
  },
  'grafana/grafana-pathfinder-app#2498': {
    kind: 'Testing',
    problem:
      'The local-cloud E2E path re-compared manifest fields against a catalog built from the same manifest, so the checks could never fail.',
    fix: 'Remove the dead comparisons, keep the identity and tier checks, and add tests for a local-tier required guide and a stale --repository file.',
  },
  'grafana/grafana-pathfinder-app#2499': {
    kind: 'Feature',
    problem:
      'There was no timing for the custom-guide catalogue request through the plugin backend, and no count of locked package milestones.',
    fix: 'Add a Faro measurement with a closed outcome per real catalogue request and a counter event for locked milestones, both without ids or URLs.',
  },
  'grafana/grafana-pathfinder-app#2623': {
    kind: 'Correctness',
    problem:
      'The nl-NL locale was missing 88 keys and still carried 6 obsolete ones, all parked in the parity baseline.',
    fix: 'Add the missing keys (with Dutch plural forms) as English fallbacks, drop the obsolete ones and prune nl-NL from the baseline.',
  },
  'grafana/grafana-pathfinder-app#2624': {
    kind: 'Correctness',
    problem:
      'The sv-SE locale was missing 88 keys and still carried 6 obsolete ones, all parked in the parity baseline.',
    fix: 'Add the missing keys (with Swedish plural forms) as English fallbacks, drop the obsolete ones and prune sv-SE from the baseline.',
  },

  // grafana-zabbix
  'grafana/grafana-zabbix#2668': {
    kind: 'Docs',
    problem:
      'The old versioned /latest/installation/ docs URL still returned 404, because a relative alias on a section index resolves against the parent path.',
    fix: 'Add absolute aliases for the versioned installation/ and features/ paths, the form other Grafana plugin docs use.',
  },

  // coverport, MicroPython, PySTAC
  'fullsend-ai/coverport#113': {
    kind: 'Testing',
    problem: 'The coverage-jira-tasks URL helpers had no unit tests.',
    fix: 'Add standard-library unittest coverage for the four helpers, including a regression guard, and run it in CI.',
  },
  'micropython/micropython#19709': {
    kind: 'Correctness',
    problem:
      'The SEEED_XIAO_ESP32C5 deploy instructions flashed firmware at offset 0, leaving the bootloader looping on “invalid header”.',
    fix: 'Use 0x2000, the bootloader offset on ESP32-C5 boards.',
  },
  'stac-utils/pystac#1804': {
    kind: 'Correctness',
    problem:
      '_set_property converted only top-level list items, so more deeply nested objects broke JSON serialization.',
    fix: 'Convert every stored value recursively, with a regression test.',
  },
  'stac-utils/pystac#1805': {
    kind: 'Feature',
    problem:
      'application/octet-stream and application/zip show up often in asset and link metadata, but MediaType had no constants for them, so users wrote the strings by hand.',
    fix: 'Add MediaType.OCTET_STREAM and MediaType.ZIP, with a test that an asset built with ZIP serializes to "application/zip".',
  },
  // kornia
  'kornia/kornia#4839': {
    kind: 'Correctness',
    problem:
      'PlanckianJitter truncates a Uniform(0, N) draw to a table index. In float16/bfloat16 on MPS, torch.rand can return exactly 1.0, which truncates to N, one past the end, so RandomPlanckianJitter intermittently raised an out-of-bounds error.',
    fix: 'Draw the index in float32 whenever the augmentation runs in half precision; float32/float64 draws are unchanged.',
  },
  'kornia/kornia#5473': {
    kind: 'Correctness',
    problem:
      'A shape-changing augmentation such as RandomCrop given a batch_prob mixing applied and skipped rows silently transformed every row, so skipped rows’ labels stopped matching their pixels and inverse() failed with a shape mismatch.',
    fix: 'Raise a ValueError on that path in forward, inverse and the augmentation audit, keeping whole-batch gates and shape-preserving augmentations unchanged. A deliberate breaking change, with tests in float32 and float64.',
  },
  'grafana/grafana-pathfinder-app#2625': {
    kind: 'Testing',
    problem:
      'A guard rejects writes whose body names a different namespace than the route. No test reached it, so removing the check left the whole Go suite green.',
    fix: 'Added POST and PUT tests that expect a 403, and confirmed that they fail once the guard is taken out.',
  },
  'grafana/grafana-pathfinder-app#2626': {
    kind: 'Correctness',
    problem:
      'The Turkish locale had drifted from English: 35 keys were missing and one was obsolete.',
    fix: 'Restored key parity with English and removed Turkish from the list of allowed exceptions, so new drift fails the check.',
  },
  'grafana/grafana-pathfinder-app#2671': {
    kind: 'Correctness',
    problem:
      'The import drop zone could be focused with the keyboard, but Enter and Space did nothing, so keyboard users could not open the file picker.',
    fix: 'Handle Enter and Space through the same file input as a click, with tests that fail on the old code.',
  },
  'grafana/grafana-pathfinder-app#2672': {
    kind: 'Feature',
    problem:
      'Authors had to rebuild existing Markdown documents block by block in the guide editor.',
    fix: 'Added an import that splits CommonMark at its headings, warns about content that will not carry over, and can be undone in one step.',
  },
  'grafana/grafana-pathfinder-app#2673': {
    kind: 'Feature',
    problem:
      'Saving or inspecting a panel opens a drawer that completely covered the docked guide the learner was following.',
    fix: 'The guide moves to a floating panel while a drawer covers it and docks again afterwards, unless the learner has moved it themselves.',
  },
  'grafana/grafana-pathfinder-app#2775': {
    kind: 'Correctness',
    problem:
      'The restart controls on a finished learning path were native buttons with their own styling instead of Grafana’s components.',
    fix: 'Switched them to Grafana UI buttons without changing behaviour, and added tests for confirming and cancelling a reset.',
  },
  'grafana/tanka#2366': {
    kind: 'Correctness',
    problem:
      '`tk tool importers` compared directories as plain text, so lib/test-1 also matched lib/test-1.something and unrelated environments were reported.',
    fix: 'Compare whole path segments, with fixtures that reproduce the reported layout.',
  },
  'grafana/tanka#2367': {
    kind: 'Docs',
    problem:
      '`tk export -l` reads as if it filtered resources, but it selects environments, so an export could quietly write nothing.',
    fix: 'Corrected the flag’s help text and pointed the docs to the option that does filter resources.',
  },
  'grafana/tanka#2369': {
    kind: 'Feature',
    problem:
      '`tk prune` deletes labelled resources in every namespace, which users did not expect.',
    fix: 'Print a warning before pruning and list the affected resources that are outside the environment’s namespace.',
  },
  'grafana/tanka#2370': {
    kind: 'Feature',
    problem:
      'Values for a Jsonnet configuration could only be passed as flags, which broke commands that do not accept those flags.',
    fix: 'Read them from TANKA_* environment variables too, with command-line flags taking precedence.',
  },
}

export const prKey = (repo: string, number: number) => `${repo}#${number}`

export type KindFilter = PrKind | 'All'

export const prMatches = (repo: string, number: number, filter: KindFilter) =>
  filter === 'All' || prDetails[prKey(repo, number)]?.kind === filter
