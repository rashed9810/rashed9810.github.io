// The Rust course at /learn/rust/: the full roadmap.
//
// Every lesson in the course is listed here, in teaching order, even the ones
// that are not written yet. A lesson is "ready" as soon as a file with the same
// slug exists in src/content/rust/ (for example src/content/rust/ownership.mdx).
// Lessons without a file show as "coming soon" on the roadmap.
//
// To publish a new lesson: write src/content/rust/<slug>.mdx (copy an existing
// lesson), keep the slug the same as here, run `npm run dev`, and check it at
// /learn/rust/<slug>/. Numbering, the part label and previous / next links come
// from this file automatically.

import type { MarkdownInstance } from 'astro';
import type { Text } from '../components/learn/i18n';

export type RustLessonFrontmatter = {
  title: string;
  titleBn: string;
  summary: string;
  summaryBn: string;
  /** Meta description for search engines. */
  description?: string;
  /** Rough reading-and-trying time in minutes. */
  minutes: number;
  updated?: string; // YYYY-MM-DD
  draft?: boolean;
};

type PlannedLesson = { slug: string; title: Text; blurb: Text };
type Part = { title: Text; goal: Text; lessons: PlannedLesson[] };

export const parts: Part[] = [
  {
    title: { en: 'Getting started', bn: 'শুরুর কথা' },
    goal: {
      en: 'Know why Rust exists, install it, and write your first programs with variables and basic types.',
      bn: 'Rust কেন এল সেটা বোঝা, install করা, আর variable ও basic type দিয়ে প্রথম program লেখা।',
    },
    lessons: [
      {
        slug: 'why-rust',
        title: { en: 'Why Rust? The big idea', bn: 'Rust কেন? মূল ভাবনাটা' },
        blurb: {
          en: 'The two old choices (fast but risky, safe but slow), how Rust escapes them, and how your code becomes a program.',
          bn: 'পুরোনো দুই রাস্তা (দ্রুত কিন্তু ঝুঁকির, নিরাপদ কিন্তু ধীর), Rust কীভাবে দুটোকেই এড়ায়, আর code কীভাবে program হয়।',
        },
      },
      {
        slug: 'setup-and-cargo',
        title: { en: 'Install Rust and meet Cargo', bn: 'Rust install আর Cargo-র সাথে পরিচয়' },
        blurb: {
          en: 'rustup, your first project, cargo run / check / build, the files Cargo makes, and how to read a compiler error.',
          bn: 'rustup, প্রথম project, cargo run / check / build, Cargo কোন file বানায়, আর compiler error কীভাবে পড়তে হয়।',
        },
      },
      {
        slug: 'variables-and-mutability',
        title: { en: 'Variables, mutability and shadowing', bn: 'Variable, mutability আর shadowing' },
        blurb: {
          en: 'Why values are locked by default, what mut unlocks, how shadowing differs, and when to use const.',
          bn: 'Value কেন ডিফল্টভাবে locked, mut কী খুলে দেয়, shadowing কোথায় আলাদা, আর const কখন।',
        },
      },
      {
        slug: 'data-types',
        title: { en: 'Data types: numbers, text, tuples, arrays', bn: 'Data type: সংখ্যা, লেখা, tuple, array' },
        blurb: {
          en: 'Integers and their sizes, overflow, floats, bool, char, tuples and arrays, and how Rust infers types.',
          bn: 'Integer আর তার size, overflow, float, bool, char, tuple ও array, আর Rust কীভাবে type আন্দাজ করে।',
        },
      },
    ],
  },
  {
    title: { en: 'Building blocks', bn: 'মূল ইট-পাথর' },
    goal: {
      en: 'Write real logic: functions, expressions, decisions and loops, then put them together in a small game.',
      bn: 'আসল logic লেখা: function, expression, সিদ্ধান্ত আর loop, তারপর সব মিলিয়ে ছোট একটা game।',
    },
    lessons: [
      {
        slug: 'functions-and-expressions',
        title: { en: 'Functions, statements and expressions', bn: 'Function, statement আর expression' },
        blurb: {
          en: 'Parameters, return values, and the one idea that makes Rust code read differently: almost everything is an expression.',
          bn: 'Parameter, return value, আর সেই এক ভাবনা যেটা Rust-কে অন্যরকম করে: প্রায় সবকিছুই expression।',
        },
      },
      {
        slug: 'control-flow',
        title: { en: 'Control flow: if, loop, while, for', bn: 'Control flow: if, loop, while, for' },
        blurb: {
          en: 'if as a value, loops that return values, ranges, labels, and choosing the right loop.',
          bn: 'Value হিসেবে if, যে loop value ফেরত দেয়, range, label, আর কোন loop কখন।',
        },
      },
      {
        slug: 'project-guessing-game',
        title: { en: 'Project: a number guessing game', bn: 'Project: সংখ্যা আন্দাজের game' },
        blurb: {
          en: 'Read input, parse it, add your first crate, compare, and loop, all in one small program.',
          bn: 'Input পড়া, parse করা, প্রথম crate যোগ করা, তুলনা আর loop, এক ছোট program-এ সব।',
        },
      },
    ],
  },
  {
    title: { en: 'Ownership: the heart of Rust', bn: 'Ownership: Rust-এর হৃদয়' },
    goal: {
      en: 'Understand memory the way Rust does: stack and heap, owners, moves, borrows, slices and lifetimes.',
      bn: 'Rust যেভাবে memory দেখে সেভাবে বোঝা: stack আর heap, owner, move, borrow, slice আর lifetime।',
    },
    lessons: [
      {
        slug: 'stack-and-heap',
        title: { en: 'Stack and heap: where values live', bn: 'Stack আর heap: value কোথায় থাকে' },
        blurb: {
          en: 'A mental model of memory you will use in every later lesson.',
          bn: 'Memory-র এমন একটা ছবি, যা পরের প্রতিটা lesson-এ কাজে লাগবে।',
        },
      },
      {
        slug: 'ownership',
        title: { en: 'Ownership and moves', bn: 'Ownership আর move' },
        blurb: {
          en: 'The three rules, why a String moves but a number copies, drop, and clone.',
          bn: 'তিনটে নিয়ম, String কেন move হয় কিন্তু সংখ্যা copy হয়, drop, আর clone।',
        },
      },
      {
        slug: 'borrowing',
        title: { en: 'Borrowing and references', bn: 'Borrowing আর reference' },
        blurb: {
          en: 'Lending a value without giving it away: & and &mut, and the rule that prevents data races.',
          bn: 'Value না দিয়ে ধার দেওয়া: & আর &mut, আর সেই নিয়ম যেটা data race আটকায়।',
        },
      },
      {
        slug: 'slices',
        title: { en: 'Slices: views into data', bn: 'Slice: data-র এক টুকরো দেখা' },
        blurb: {
          en: '&str and &[T]: borrowing part of a string or array safely.',
          bn: '&str আর &[T]: string বা array-র একটা অংশ নিরাপদে ধার নেওয়া।',
        },
      },
      {
        slug: 'lifetimes-intro',
        title: { en: 'Lifetimes: how long a borrow lasts', bn: 'Lifetime: ধার কতক্ষণ টেকে' },
        blurb: {
          en: 'Dangling references, what \'a really means, and the elision rules that hide most lifetimes.',
          bn: 'Dangling reference, \'a আসলে কী বোঝায়, আর elision rule যেগুলো বেশিরভাগ lifetime লুকিয়ে রাখে।',
        },
      },
    ],
  },
  {
    title: { en: 'Modeling data', bn: 'Data সাজানো' },
    goal: {
      en: 'Describe your own data with structs and enums, and take it apart safely with pattern matching.',
      bn: 'Struct আর enum দিয়ে নিজের data বানানো, আর pattern matching দিয়ে নিরাপদে খুলে দেখা।',
    },
    lessons: [
      {
        slug: 'structs-and-methods',
        title: { en: 'Structs and methods', bn: 'Struct আর method' },
        blurb: {
          en: 'Grouping data, impl blocks, self, &self and &mut self, and associated functions like new.',
          bn: 'Data একসাথে রাখা, impl block, self, &self আর &mut self, আর new-এর মতো associated function।',
        },
      },
      {
        slug: 'enums-and-option',
        title: { en: 'Enums and Option', bn: 'Enum আর Option' },
        blurb: {
          en: 'A value that is one of several shapes, and how Option replaces null.',
          bn: 'এমন value যা কয়েকটা রূপের যেকোনো একটা, আর Option কীভাবে null-এর জায়গা নেয়।',
        },
      },
      {
        slug: 'pattern-matching',
        title: { en: 'Pattern matching', bn: 'Pattern matching' },
        blurb: {
          en: 'match, if let, let else, destructuring and guards, and why the compiler checks every case.',
          bn: 'match, if let, let else, destructuring আর guard, আর compiler কেন প্রতিটা case যাচাই করে।',
        },
      },
    ],
  },
  {
    title: { en: 'Handling errors', bn: 'Error সামলানো' },
    goal: {
      en: 'Tell bugs from expected failures, and handle failures cleanly with Result and the ? operator.',
      bn: 'Bug আর প্রত্যাশিত ব্যর্থতা আলাদা করা, আর Result ও ? দিয়ে পরিষ্কারভাবে সামলানো।',
    },
    lessons: [
      {
        slug: 'panic-and-result',
        title: { en: 'panic! and Result', bn: 'panic! আর Result' },
        blurb: {
          en: 'When to crash, when to return an error, and unwrap / expect.',
          bn: 'কখন program থামানো উচিত, কখন error ফেরত দেওয়া, আর unwrap / expect।',
        },
      },
      {
        slug: 'question-mark-and-custom-errors',
        title: { en: 'The ? operator and your own errors', bn: '? operator আর নিজের error type' },
        blurb: {
          en: 'Passing errors up, From conversions, custom error enums, and the thiserror and anyhow crates.',
          bn: 'Error উপরে পাঠানো, From conversion, নিজের error enum, আর thiserror ও anyhow crate।',
        },
      },
    ],
  },
  {
    title: { en: 'Collections and iterators', bn: 'Collection আর iterator' },
    goal: {
      en: 'Store many values, handle text (Bangla included) correctly, and process data with closures and iterators.',
      bn: 'অনেক value রাখা, লেখা (বাংলাও) ঠিকভাবে সামলানো, আর closure ও iterator দিয়ে data process করা।',
    },
    lessons: [
      {
        slug: 'vectors',
        title: { en: 'Vec: a growable list', bn: 'Vec: বাড়তে পারা list' },
        blurb: {
          en: 'Pushing, reading, looping, and what happens in memory when a Vec grows.',
          bn: 'Push, পড়া, loop, আর Vec বড় হলে memory-তে কী ঘটে।',
        },
      },
      {
        slug: 'strings-and-utf8',
        title: { en: 'Strings, UTF-8 and Bangla text', bn: 'String, UTF-8 আর বাংলা লেখা' },
        blurb: {
          en: 'String vs &str, bytes vs chars, and why "বাংলা".len() is not 5.',
          bn: 'String বনাম &str, byte বনাম char, আর "বাংলা".len() কেন ৫ নয়।',
        },
      },
      {
        slug: 'hashmaps',
        title: { en: 'HashMap: looking things up by key', bn: 'HashMap: key দিয়ে খোঁজা' },
        blurb: {
          en: 'Insert, get, the entry API, and counting words.',
          bn: 'Insert, get, entry API, আর শব্দ গোনা।',
        },
      },
      {
        slug: 'closures',
        title: { en: 'Closures', bn: 'Closure' },
        blurb: {
          en: 'Small functions that capture their surroundings, and Fn, FnMut, FnOnce.',
          bn: 'আশপাশের value ধরে রাখা ছোট function, আর Fn, FnMut, FnOnce।',
        },
      },
      {
        slug: 'iterators',
        title: { en: 'Iterators', bn: 'Iterator' },
        blurb: {
          en: 'Lazy pipelines: map, filter, fold, collect, and why they are as fast as loops.',
          bn: 'Lazy pipeline: map, filter, fold, collect, আর এগুলো কেন loop-এর মতোই দ্রুত।',
        },
      },
    ],
  },
  {
    title: { en: 'Organizing and testing code', bn: 'Code সাজানো আর test করা' },
    goal: {
      en: 'Split a program into modules and crates, manage it with Cargo, and prove it works with tests.',
      bn: 'Program-কে module আর crate-এ ভাগ করা, Cargo দিয়ে সামলানো, আর test দিয়ে প্রমাণ করা যে ঠিক চলে।',
    },
    lessons: [
      {
        slug: 'modules-and-crates',
        title: { en: 'Modules, packages and crates', bn: 'Module, package আর crate' },
        blurb: {
          en: 'mod, pub, use, files and folders, and how a crate is built.',
          bn: 'mod, pub, use, file আর folder, আর একটা crate কীভাবে গড়ে ওঠে।',
        },
      },
      {
        slug: 'cargo-in-depth',
        title: { en: 'Cargo in depth', bn: 'Cargo বিস্তারিত' },
        blurb: {
          en: 'Dependencies and versions, features, workspaces, release builds, rustfmt, clippy and docs.',
          bn: 'Dependency আর version, feature, workspace, release build, rustfmt, clippy আর docs।',
        },
      },
      {
        slug: 'testing',
        title: { en: 'Writing tests', bn: 'Test লেখা' },
        blurb: {
          en: 'Unit tests, integration tests, doc tests, and testing code that returns errors.',
          bn: 'Unit test, integration test, doc test, আর error ফেরত দেওয়া code-এর test।',
        },
      },
      {
        slug: 'debugging',
        title: { en: 'Debugging and reading errors', bn: 'Debugging আর error পড়া' },
        blurb: {
          en: 'dbg!, logging, backtraces, a debugger, and turning compiler errors into fixes.',
          bn: 'dbg!, logging, backtrace, debugger, আর compiler error থেকে সমাধানে পৌঁছানো।',
        },
      },
    ],
  },
  {
    title: { en: 'Generics and traits', bn: 'Generic আর trait' },
    goal: {
      en: 'Write code that works for many types without losing speed, and describe shared behaviour with traits.',
      bn: 'এমন code লেখা যা অনেক type-এ চলে কিন্তু গতি হারায় না, আর trait দিয়ে একই রকম আচরণ বোঝানো।',
    },
    lessons: [
      {
        slug: 'generics',
        title: { en: 'Generics', bn: 'Generic' },
        blurb: {
          en: 'One function for many types, and monomorphization: why generics cost nothing at run time.',
          bn: 'অনেক type-এর জন্য একটাই function, আর monomorphization: run time-এ generic কেন বিনা খরচে।',
        },
      },
      {
        slug: 'traits',
        title: { en: 'Traits: shared behaviour', bn: 'Trait: একই রকম আচরণ' },
        blurb: {
          en: 'Defining and implementing traits, default methods, and trait bounds.',
          bn: 'Trait বানানো ও implement করা, default method, আর trait bound।',
        },
      },
      {
        slug: 'trait-objects',
        title: { en: 'Trait objects and dyn', bn: 'Trait object আর dyn' },
        blurb: {
          en: 'Static vs dynamic dispatch, Box<dyn Trait>, and when to choose which.',
          bn: 'Static বনাম dynamic dispatch, Box<dyn Trait>, আর কখন কোনটা।',
        },
      },
      {
        slug: 'std-traits',
        title: { en: 'The everyday standard traits', bn: 'রোজকার standard trait' },
        blurb: {
          en: 'Debug, Display, Clone, Copy, PartialEq, Default, From and Into, and derive.',
          bn: 'Debug, Display, Clone, Copy, PartialEq, Default, From ও Into, আর derive।',
        },
      },
      {
        slug: 'lifetimes-in-depth',
        title: { en: 'Lifetimes in depth', bn: 'Lifetime আরও গভীরে' },
        blurb: {
          en: 'Lifetimes in structs and impls, \'static, and reading lifetime errors with confidence.',
          bn: 'Struct আর impl-এ lifetime, \'static, আর lifetime error আত্মবিশ্বাসের সাথে পড়া।',
        },
      },
    ],
  },
  {
    title: { en: 'Smart pointers', bn: 'Smart pointer' },
    goal: {
      en: 'Use the heap on purpose: boxes, shared ownership, and mutation behind a shared reference.',
      bn: 'জেনেবুঝে heap ব্যবহার: Box, shared ownership, আর shared reference-এর পেছনে বদল।',
    },
    lessons: [
      {
        slug: 'box',
        title: { en: 'Box<T>: a value on the heap', bn: 'Box<T>: heap-এ একটা value' },
        blurb: {
          en: 'Recursive types, large values, and trait objects.',
          bn: 'Recursive type, বড় value, আর trait object।',
        },
      },
      {
        slug: 'rc-and-arc',
        title: { en: 'Rc and Arc: shared ownership', bn: 'Rc আর Arc: ভাগের ownership' },
        blurb: {
          en: 'Reference counting, and why Arc is the thread-safe version.',
          bn: 'Reference counting, আর Arc কেন thread-safe সংস্করণ।',
        },
      },
      {
        slug: 'refcell',
        title: { en: 'RefCell and interior mutability', bn: 'RefCell আর interior mutability' },
        blurb: {
          en: 'Moving the borrow check to run time, and the Rc<RefCell<T>> pattern.',
          bn: 'Borrow check-কে run time-এ সরিয়ে নেওয়া, আর Rc<RefCell<T>> pattern।',
        },
      },
      {
        slug: 'drop-deref-weak',
        title: { en: 'Drop, Deref and Weak', bn: 'Drop, Deref আর Weak' },
        blurb: {
          en: 'Clean-up code, auto-deref, and breaking reference cycles.',
          bn: 'পরিষ্কারের code, auto-deref, আর reference cycle ভাঙা।',
        },
      },
    ],
  },
  {
    title: { en: 'Concurrency', bn: 'Concurrency' },
    goal: {
      en: 'Run work on many threads at once, with the compiler stopping data races before they happen.',
      bn: 'একসাথে অনেক thread-এ কাজ চালানো, আর compiler আগেই data race আটকে দেয়।',
    },
    lessons: [
      {
        slug: 'threads',
        title: { en: 'Threads', bn: 'Thread' },
        blurb: {
          en: 'spawn, join, move closures, and scoped threads.',
          bn: 'spawn, join, move closure, আর scoped thread।',
        },
      },
      {
        slug: 'channels',
        title: { en: 'Message passing with channels', bn: 'Channel দিয়ে বার্তা পাঠানো' },
        blurb: {
          en: 'Sending values between threads, many senders, and worker pools.',
          bn: 'Thread থেকে thread-এ value পাঠানো, অনেক sender, আর worker pool।',
        },
      },
      {
        slug: 'shared-state',
        title: { en: 'Shared state: Mutex, Arc, Send and Sync', bn: 'Shared state: Mutex, Arc, Send আর Sync' },
        blurb: {
          en: 'Locks, atomics, deadlocks, and the two traits that make "fearless concurrency" real.',
          bn: 'Lock, atomic, deadlock, আর সেই দুই trait যারা "fearless concurrency" সত্যি করে।',
        },
      },
    ],
  },
  {
    title: { en: 'Async Rust', bn: 'Async Rust' },
    goal: {
      en: 'Handle thousands of waiting tasks with async and await, and know what the runtime does for you.',
      bn: 'async আর await দিয়ে হাজারো অপেক্ষমাণ কাজ সামলানো, আর runtime আপনার জন্য কী করে তা জানা।',
    },
    lessons: [
      {
        slug: 'async-basics',
        title: { en: 'Why async? Futures and polling', bn: 'Async কেন? Future আর polling' },
        blurb: {
          en: 'Threads vs tasks, what a Future is, and what .await really does.',
          bn: 'Thread বনাম task, Future কী, আর .await আসলে কী করে।',
        },
      },
      {
        slug: 'tokio',
        title: { en: 'async / await with Tokio', bn: 'Tokio দিয়ে async / await' },
        blurb: {
          en: 'The runtime, spawning tasks, timers, and async I/O.',
          bn: 'Runtime, task spawn, timer, আর async I/O।',
        },
      },
      {
        slug: 'async-patterns',
        title: { en: 'Async patterns', bn: 'Async pattern' },
        blurb: {
          en: 'join, select, channels, timeouts, cancellation, and common pitfalls.',
          bn: 'join, select, channel, timeout, cancellation, আর সাধারণ ফাঁদ।',
        },
      },
    ],
  },
  {
    title: { en: 'Real projects', bn: 'আসল project' },
    goal: {
      en: 'Put everything together in programs you could actually use and show.',
      bn: 'সব শেখা একসাথে লাগিয়ে এমন program বানানো, যা সত্যিই কাজে লাগে আর দেখানো যায়।',
    },
    lessons: [
      {
        slug: 'project-cli',
        title: { en: 'Project: a command-line search tool', bn: 'Project: command-line search tool' },
        blurb: {
          en: 'Arguments with clap, reading files, errors, and tests.',
          bn: 'clap দিয়ে argument, file পড়া, error, আর test।',
        },
      },
      {
        slug: 'project-text-stats',
        title: { en: 'Project: a Bangla-aware text analyzer', bn: 'Project: বাংলা-বোঝা text analyzer' },
        blurb: {
          en: 'Words, characters and frequencies done right for Unicode text.',
          bn: 'Unicode লেখায় শব্দ, অক্ষর আর frequency ঠিকভাবে গোনা।',
        },
      },
      {
        slug: 'project-web-api',
        title: { en: 'Project: a web API with Axum', bn: 'Project: Axum দিয়ে web API' },
        blurb: {
          en: 'Routes, JSON with serde, shared state, and error responses.',
          bn: 'Route, serde দিয়ে JSON, shared state, আর error response।',
        },
      },
      {
        slug: 'project-concurrent-downloader',
        title: { en: 'Project: a concurrent downloader', bn: 'Project: concurrent downloader' },
        blurb: {
          en: 'Many downloads at once with async tasks, limits and progress.',
          bn: 'Async task দিয়ে একসাথে অনেক download, সীমা আর progress।',
        },
      },
    ],
  },
  {
    title: { en: 'Advanced Rust', bn: 'Advanced Rust' },
    goal: {
      en: 'Look under the hood: advanced traits, macros, unsafe code and performance.',
      bn: 'ভেতরটা দেখা: advanced trait, macro, unsafe code আর performance।',
    },
    lessons: [
      {
        slug: 'advanced-traits',
        title: { en: 'Advanced traits and types', bn: 'Advanced trait আর type' },
        blurb: {
          en: 'Associated types, operator overloading, supertraits, newtypes, and the never type.',
          bn: 'Associated type, operator overloading, supertrait, newtype, আর never type।',
        },
      },
      {
        slug: 'macros',
        title: { en: 'Macros', bn: 'Macro' },
        blurb: {
          en: 'macro_rules! from scratch, and what derive and procedural macros do.',
          bn: 'একদম শুরু থেকে macro_rules!, আর derive ও procedural macro কী করে।',
        },
      },
      {
        slug: 'unsafe-and-ffi',
        title: { en: 'Unsafe Rust and FFI', bn: 'Unsafe Rust আর FFI' },
        blurb: {
          en: 'What unsafe allows, what it does not, raw pointers, and calling C.',
          bn: 'unsafe কী করতে দেয় আর কী দেয় না, raw pointer, আর C call করা।',
        },
      },
      {
        slug: 'performance',
        title: { en: 'Performance and zero-cost abstractions', bn: 'Performance আর zero-cost abstraction' },
        blurb: {
          en: 'Measuring with benchmarks, avoiding allocations, and reading what the compiler made.',
          bn: 'Benchmark দিয়ে মাপা, অপ্রয়োজনীয় allocation এড়ানো, আর compiler কী বানাল তা দেখা।',
        },
      },
      {
        slug: 'next-steps',
        title: { en: 'Where to go next', bn: 'এরপর কোথায়' },
        blurb: {
          en: 'Embedded, WebAssembly, systems work, the community, and how to keep growing.',
          bn: 'Embedded, WebAssembly, systems কাজ, community, আর কীভাবে এগিয়ে যাওয়া যায়।',
        },
      },
    ],
  },
];

// ---------- Derived data (no need to edit below) ----------

const files = import.meta.glob<MarkdownInstance<RustLessonFrontmatter>>('../content/rust/*.mdx', { eager: true });
const fileBySlug = Object.fromEntries(
  Object.entries(files)
    .filter(([, mod]) => !mod.frontmatter.draft)
    .map(([path, mod]) => [path.split('/').pop()!.replace(/\.mdx$/, ''), mod]),
);

export type RustLesson = PlannedLesson & {
  /** 1-based number across the whole course. */
  n: number;
  /** 1-based part number. */
  part: number;
  partTitle: Text;
  href: string;
  ready: boolean;
  mod?: MarkdownInstance<RustLessonFrontmatter>;
};

let counter = 0;
export const lessons: RustLesson[] = parts.flatMap((p, pi) =>
  p.lessons.map((l) => {
    counter += 1;
    const mod = fileBySlug[l.slug];
    return { ...l, n: counter, part: pi + 1, partTitle: p.title, href: `/learn/rust/${l.slug}/`, ready: !!mod, mod };
  }),
);

export const readyLessons = lessons.filter((l) => l.ready);

// A file in src/content/rust/ whose slug is not in the roadmap is a mistake:
// fail the build loudly rather than publish a page nobody can reach.
for (const slug of Object.keys(fileBySlug)) {
  if (!lessons.some((l) => l.slug === slug)) {
    throw new Error(`src/content/rust/${slug}.mdx is not listed in src/data/rust.ts. Add it to a part there.`);
  }
}
