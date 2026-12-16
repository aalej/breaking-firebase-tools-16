## Status definition

OK - No issues raised

SKIP - Skipped due to no meaningful change

ODD - Has behavior that is ODD, not a bug though, just something worth noting

FIXED - Something was done to update the behavior

## Commits to test

```json
{
  "5b619c4dcaa2c967c323196a7d2997979cf59e18$": "fix!: add validation for names of task queue funcs (#10834)",
  "bf4538ce300329a44bc93529f7c5a6e57351d8c0$": "Merge branch 'main' into next",
  "61fe8f2c2cacd5651852995d69b93959f0d53c01$": "feat(cli): add Command.deprecated(message) and deprecate ext commands (#11643)",
  "79512a1241843a5ed8456249f68f004e246d1575$": "refactor(functions)!: disallow unannounced remoteSource, configDir, and prefix in firebase.json (#11645)",
  "083c17e1429106826d53193160bf2244e6d4a726$": "fix(apiv2): fall back to omitting x-goog-user-project on USER_PROJECT_DENIED (#11663)",
  "c3d60d305a723d6a15460786aab4542f3269a35d$": "feat(init)!: remove extensions option from firebase init (#11649)",
  "796d253e107414120fffe5d9c0ca757e41eab749$": "refactor(mcp)!: remove canned MCP prompts (#11688)",
  "6777797647c1f0ebc1fadd1403cf401f7dccc57a$": "feat(deps)!: update superstatic to ^12.0.0 (#11658)",
  "52d69bb941848323eeb7c0c4a21c32346f9a8d02$": "fix(deps): update ws to ^8.23.0 (GHSA-37g9-w4hg-h9qr) (#11689)",
  "a226d8aa90eccffeaec1877fd746ce3da7b55f36$": "feat(apiv2)!: default API calls to set x-goog-user-project (#11646)",
  "0f481969dd8b1816ef5e489040e2606d32a5631d$": "fix(deps): upgrade tar to ^8.1.2 (CVE-2026-140234..140252) (#11657)",
  "4e477fc2678e7d11fa92870f5f413ed61f2db956$": "feat(emulators)!: require Java 25 and update Firestore emulator to v1.23.0 (#11430)",
  "cdfb236830d25b0c4cce384a66fff800d77fc823$": "feat(deps)!: drop Node 20 and upgrade Google Cloud dependencies (#11589)",
  "b83f2202a137aaa8c7e35ee18d69f4b851fec886$": "Merge branch 'main' into next",
  "2b3c75694054aa82fe84ac5a2952687ed3f6ffc1$": "Merge branch 'main' into next",
  "90bb8dd73b383e4512a5f17dd1a63b061932a21f$": "Merge branch 'main' into next",
  "95eb2e50fc2210d41c8aa12fdc2ed1fb3b9e20d9$": "throw error when filter in --only target is invalid (#10577)"
}
```

## Testing commits + misc

### 5b619c4dcaa2c967c323196a7d2997979cf59e18 - OK

Commit Message: fix!: add validation for names of task queue funcs (#10834)

<details>
    <summary>deploying a task function with invalid name `dummy_function` errors out - ok</summary>

1. Run `$ node /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/bin/firebase.js deploy --only functions:dummy_function --project PROJECT_ID`
   - Error is thrown indicating function name in invalid - `Error: Task queue function name(s) dummy_function cannot be used as Cloud Tasks queue IDs. Rename each function to use only letters, numbers, and hyphens. In Python, use camelCase (for example, myTaskFunction) or a single word. Previously deployed functions with invalid names can be removed via firebase deploy or firebase functions:delete.`

```
$ node /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/bin/firebase.js deploy --only functions:dummy_function --project PROJECT_ID

=== Deploying to 'PROJECT_ID'...

i  deploying functions
i  functions: preparing codebase default for deployment
i  functions: ensuring required API cloudfunctions.googleapis.com is enabled...
i  functions: ensuring required API cloudbuild.googleapis.com is enabled...
i  artifactregistry: ensuring required API artifactregistry.googleapis.com is enabled...
i  functions: Loading and analyzing source code for codebase default to determine what to deploy
(node:23200) [DEP0190] DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities, as the arguments are not escaped, only concatenated.
(Use `node --trace-deprecation ...` to show where the warning was created)
DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities, as the arguments are not escaped, only concatenated.
    at normalizeSpawnArguments (node:child_process:644:15)
    at Object.spawn (node:child_process:789:13)
    at spawn (/Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/node_modules/cross-spawn/index.js:12:24)
    at runWithVirtualEnv (/Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/functions/python.js:29:36)
    at Delegate.modulesDir (/Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/deploy/functions/runtimes/python/index.js:78:58)
    at Delegate.serveAdmin (/Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/deploy/functions/runtimes/python/index.js:123:39)
    at Delegate.discoverBuild (/Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/deploy/functions/runtimes/python/index.js:189:44)
    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
    at async loadCodebases (/Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/deploy/functions/prepare.js:549:33)
    at async prepare (/Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/deploy/functions/prepare.js:183:24)
 * Serving Flask app 'serving'
 * Debug mode: off

WARNING: This is a development server. Do not use it in a production deployment. Use a production WSGI server instead.
 * Running on http://127.0.0.1:8081

Press CTRL+C to quit

127.0.0.1 - - [15/Dec/2026 21:04:07] "GET /__/functions.yaml HTTP/1.1" 200 -

127.0.0.1 - - [15/Dec/2026 21:04:07] "GET /__/quitquitquit HTTP/1.1" 200 -

/bin/sh: line 1: 23222 Terminated: 15          python3.14 "/Library/Frameworks/Python.framework/Versions/3.14/lib/python3.14/site-packages/firebase_functions/private/serving.py"

i  functions: preparing functions directory for uploading...
i  functions: packaged /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/5b619c4dcaa2c967c323196a7d2997979cf59e18/functions (4.41 MB) for uploading

Error: Task queue function name(s) dummy_function cannot be used as Cloud Tasks queue IDs. Rename each function to use only letters, numbers, and hyphens. In Python, use camelCase (for example, myTaskFunction) or a single word. Previously deployed functions with invalid names can be removed via firebase deploy or firebase functions:delete.
```

</details>

### bf4538ce300329a44bc93529f7c5a6e57351d8c0 - SKIP

Commit Message: Merge branch 'main' into next

<details>
    <summary></summary>
</details>

### 61fe8f2c2cacd5651852995d69b93959f0d53c01 - ODD

Commit Message: feat(cli): add Command.deprecated(message) and deprecate ext commands (#11643)

Note:

---

Deprecation message is shown in the end of the command's run and is never shown if the command errors out.

It might be worth moving the deprecation message to show when the command is invoked, not when it completes

---

<details>
    <summary>successful command invocation</summary>

This correctly shows the deprecation warning message

```
$ node /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/bin/firebase.js ext:export --project PROJECT_ID
i  extensions: ensuring required API firebaseextensions.googleapis.com is enabled...
The following Extension instances will be saved locally:

1. firestore-bigquery-export (firebase/firestore-bigquery-export@0.3.2)
Configuration will be written to 'extensions/firestore-bigquery-export.env'
        TABLE_PARTITIONING=NONE
        DATASET_LOCATION=us
        DATABASE_REGION=us-central1
        TABLE_ID=posts
        EXCLUDE_OLD_DATA=no
        BIGQUERY_PROJECT_ID=${param:PROJECT_ID}
        MAX_DISPATCHES_PER_SECOND=100
        TIME_PARTITIONING_FIELD_TYPE=omit
        LOG_LEVEL=info
        COLLECTION_PATH=posts
        VIEW_TYPE=view
? Do you wish to add these Extension instances to firebase.json? (Y/n)  WILDCARD_IDS=false
        MAX_ENQUEUE_ATTEMPTS=3
        DATABASE=(default)
        DATASET_ID=firestore_export
        USE_NEW_SNAPSHOT_QUERY_SYNTAX=no

✔ Do you wish to add these Extension instances to firebase.json? No
Exiting. No changes made.
⚠  The ext:export command is deprecated and will be removed in a future major version. Firebase Extensions will shut down on March 31, 2027. We recommend migrating active instances to function kits. Learn more & view migration steps: https://firebase.google.com/docs/extensions/faq-and-troubleshooting
```

</details>

<details>
    <summary>erroring out command invocation</summary>

Warning message is shown

```
$ node /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/bin/firebase.js ext:install --project PROJECT_ID
i  extensions: ensuring required API firebaseextensions.googleapis.com is enabled...
i  extensions: Checking project IAM policy...
✔  extensions: Project IAM policy OK

Error: Extension ref is required to install. To see a full list of available extensions, go to Extensions Hub (https://extensions.dev/extensions).
```

</details>

### 79512a1241843a5ed8456249f68f004e246d1575 - FIXED

Commit Message: refactor(functions)!: disallow unannounced remoteSource, configDir, and prefix in firebase.json (#11645)

Can test `prefix`, however I have no idea for `remoteSource` and `configDir`

<details>
    <summary>prefix is no longer allowed. However a weird error is raised with the emulators</summary>

deploying

```
$ node /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/bin/firebase.js deploy --only functions --project PROJECT_ID

=== Deploying to 'PROJECT_ID'...

i  deploying functions

Error: 'prefix' is not supported in firebase.json functions configuration.
```

emulators - an odd error is thrown when using `prefix` config

```
Error: Extensions Emulator is running but Functions emulator is not. This should never happen.
```

```
$ node /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/bin/firebase.js emulators:start --project demo-project
i  emulators: Starting emulators: functions, extensions
i  emulators: Detected demo project ID "demo-project", emulated services will use a demo configuration and attempts to access non-emulated services for this project will fail.
⬢  functions: Failed to start Functions emulator: 'prefix' is not supported in firebase.json functions configuration.

Error: Extensions Emulator is running but Functions emulator is not. This should never happen.
```

</details>

#### Fix for the Extensions emulator starting issue

PR - https://github.com/firebase/firebase-tools/pull/11752

<details>
    <summary>the Extention Emulator error no longer appears when starting the emulators</summary>

```
$ node /Users/USERNAME/Desktop/firebase-tools/git-clone/firebase-tools/lib/bin/firebase.js emulators:start --project demo-project
i  emulators: Starting emulators: functions, extensions
i  emulators: Detected demo project ID "demo-project", emulated services will use a demo configuration and attempts to access non-emulated services for this project will fail.
i  emulators: Shutting down emulators.

Error: 'prefix' is not supported in firebase.json functions configuration.

Having trouble? Try firebase [command] --help
```

</details>

### 083c17e1429106826d53193160bf2244e6d4a726 - TODO

Commit Message: fix(apiv2): fall back to omitting x-goog-user-project on USER_PROJECT_DENIED (#11663)

<details>
    <summary></summary>
</details>

### c3d60d305a723d6a15460786aab4542f3269a35d - OK

Commit Message: feat(init)!: remove extensions option from firebase init (#11649)

<details>
    <summary>`init extensions` throws an error, extensions is not a supported feature - ok</summary>

```
$ node /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/bin/firebase.js init extensions --project demo-project

Error: extensions is not a supported feature; must be one of dataconnect, firestore, genkit, functions, apphosting, hosting, storage, emulators, remoteconfig, database, hosting:github, dataconnect:sdk, auth, dataconnect:resolver, ailogic, aitools.
```

</details>

### 796d253e107414120fffe5d9c0ca757e41eab749 - SKIPPED

Commit Message: refactor(mcp)!: remove canned MCP prompts (#11688)

Reading through the entire PR - https://github.com/firebase/firebase-tools/pull/11688, this seems to just be removing old no longer up to date prompts

### 6777797647c1f0ebc1fadd1403cf401f7dccc57a - OK

Commit Message: feat(deps)!: update superstatic to ^12.0.0 (#11658)

<details>
    <summary>hosting + func rewrites work for emulators</summary>

This is working fine. From what I can tell, what's affected is hosting emulator + functions rewrites for the emulator

- `node /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/bin/firebase.js emulators:start --project demo-project`
  - Worked fine, curling rewrites also worked

```
$ curl -I http://127.0.0.1:5000
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8
Content-Length: 4606
ETag: fa601408280098860beba02d58a2b5d3
Last-Modified: Tue, 15 Dec 2026 16:47:06 GMT
Vary: Accept-Encoding
Date: Tue, 15 Dec 2026 17:08:43 GMT
Connection: keep-alive
Keep-Alive: timeout=5

$ curl -I http://127.0.0.1:5000/testrewrite
HTTP/1.1 200 OK
connection: close
content-length: 20
content-type: text/html; charset=utf-8
date: Tue, 15 Dec 2026 17:08:48 GMT
etag: W/"14-z3iZXchEt5DVWZKsMncy8Wl4KSQ"
vary: Origin, Accept-Encoding, Authorization, Cookie
x-powered-by: Express
cache-control: private
```

</details>

### 52d69bb941848323eeb7c0c4a21c32346f9a8d02 - SKIPPED

Commit Message: fix(deps): update ws to ^8.23.0 (GHSA-37g9-w4hg-h9qr) (#11689)

note: Skipping this as this moslty involed package update - https://github.com/firebase/firebase-tools/pull/11689

### a226d8aa90eccffeaec1877fd746ce3da7b55f36 - TODO

Commit Message: feat(apiv2)!: default API calls to set x-goog-user-project (#11646)

<details>
    <summary></summary>
</details>

### 0f481969dd8b1816ef5e489040e2606d32a5631d - OK

Commit Message: fix(deps): upgrade tar to ^8.1.2 (CVE-2026-140234..140252) (#11657)

I think this change mostly involves App Hosting since that's the codebase that uses `tar`

<details>
    <summary>`apphosting:backends:list` - ok</summary>

```
$ node /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/bin/firebase.js apphosting:backends:list --project PROJECT_ID
```

</details>

<details>
    <summary>`deploy --only apphosting` - ok</summary>

```
$ node /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/bin/firebase.js deploy --only apphosting --project PROJECT_ID

=== Deploying to 'PROJECT_ID'...

i  deploying apphosting
⚠  Failed to grant roles to the default App Hosting compute service account. Make sure you have the resourcemanager.projects.setIamPolicy permission. If the service account already has these roles, this warning can be safely ignored.
i  apphosting: Found backend(s) my-web-app
i  apphosting: Zipped source for backend my-web-app
i  apphosting: Uploading source for backend my-web-app...
i  apphosting: Uploaded at gs://firebaseapphosting-sources-PROJECT_NUMBER-us-central1/my-web-app--14916-TDoI0ohMj58c-.zip
i  apphosting: You may also track the rollout(s) at:
        https://console.firebase.google.com/project/PROJECT_ID/apphosting
✔  apphosting: Rollout for backend my-web-app complete!
✔  apphosting: Your backend is now deployed at:
        https://my-web-app--PROJECT_ID.us-central1.hosted.app

✔  Deploy complete!

Project Console: https://console.firebase.google.com/project/PROJECT_ID/overview
```

</details>

### 4e477fc2678e7d11fa92870f5f413ed61f2db956 - OK

Commit Message: feat(emulators)!: require Java 25 and update Firestore emulator to v1.23.0 (#11430)

<details>
    <summary>Java 22 fails - ok</summary>

1. Run `export JAVA_HOME=$(/usr/libexec/java_home -v 22)`
   - I have 2 java versions installed, 25 and 22. I need to switch to 22 to test this
2. Run `node /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/bin/firebase.js emulators:start`

```
$ node /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/bin/firebase.js emulators:start
i  emulators: Shutting down emulators.

Error: firebase-tools no longer supports Java version before 25. Please install a JDK at version 25 or above to get a compatible runtime.
```

</details>

<details>
    <summary>Java 25 succeeds - ok</summary>

1. Run `java --version`
   - `openjdk 25.0.2`
1. Run `node /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/bin/firebase.js emulators:start`

```
$ node /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/bin/firebase.js emulators:start
i  emulators: Starting emulators: firestore
i  emulators: Detected demo project ID "demo-no-project", emulated services will use a demo configuration and attempts to access non-emulated services for this project will fail.
i  firestore: downloading cloud-firestore-emulator-v1.23.0.jar...
Progress: =====================================================================================================================================> (100% of 140MB)
i  firestore: Removing outdated emulator files: cloud-firestore-emulator-v1.22.0.jar
i  firestore: Firestore Emulator logging to firestore-debug.log
✔  firestore: Firestore Emulator was started in standard edition.
✔  firestore: Firestore Emulator UI websocket is running on 9150.

┌─────────────────────────────────────────────────────────────┐
│ ✔  All emulators ready! It is now safe to connect your app. │
│ i  View Emulator UI at http://127.0.0.1:4000/               │
└─────────────────────────────────────────────────────────────┘

┌───────────┬────────────────┬─────────────────────────────────┐
│ Emulator  │ Host:Port      │ View in Emulator UI             │
├───────────┼────────────────┼─────────────────────────────────┤
│ Firestore │ 127.0.0.1:8080 │ http://127.0.0.1:4000/firestore │
└───────────┴────────────────┴─────────────────────────────────┘
  Emulator Hub host: 127.0.0.1 port: 4400
  Other reserved ports: 4500, 9150

Issues? Report them at https://github.com/firebase/firebase-tools/issues and attach the *-debug.log files.
```

</details>

### cdfb236830d25b0c4cce384a66fff800d77fc823 - OK slightly ODD

Commit Message: feat(deps)!: drop Node 20 and upgrade Google Cloud dependencies (#11589)

<details>
    <summary>this works, but the message is misleading `upgrade Node.js to version >=22.0.0 || >=24.0.0`, need to include `>=26.0.0`</summary>

`node -v`

```
$ node -v
v20.20.2
```

`firebase --version`

```
$ node /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/bin/firebase.js --version
Firebase CLI v15.39.0 is incompatible with Node.js v20.20.2 Please upgrade Node.js to version >=22.0.0 || >=24.0.0
```

</details>

### b83f2202a137aaa8c7e35ee18d69f4b851fec886 - SKIP

Commit Message: Merge branch 'main' into next

### 2b3c75694054aa82fe84ac5a2952687ed3f6ffc1 - SKIP

Commit Message: Merge branch 'main' into next

### 90bb8dd73b383e4512a5f17dd1a63b061932a21f - SKIP

Commit Message: Merge branch 'main' into next

### 95eb2e50fc2210d41c8aa12fdc2ed1fb3b9e20d9 - OK

Commit Message: throw error when filter in --only target is invalid (#10577)

<details>
    <summary>testing with valid filter `functions:func1,functions:func2` - ok</summary>

```
$ node /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/bin/firebase.js deploy --dry-run --project PROJECT_ID --only functions:func1,functions:func2

=== Deploying to 'PROJECT_ID'...

i  deploying functions
i  functions: preparing codebase default for deployment
i  functions: ensuring required API cloudfunctions.googleapis.com is enabled...
i  functions: ensuring required API cloudbuild.googleapis.com is enabled...
i  artifactregistry: ensuring required API artifactregistry.googleapis.com is enabled...
i  functions: Loading and analyzing source code for codebase default to determine what to deploy
Serving at port 8828

i  extensions: ensuring required API firebaseextensions.googleapis.com is enabled...
i  functions: preparing functions directory for uploading...
i  functions: packaged /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/95eb2e50fc2210d41c8aa12fdc2ed1fb3b9e20d9/functions (68.65 KB) for uploading
i  functions: ensuring required API run.googleapis.com is enabled...
i  functions: ensuring required API eventarc.googleapis.com is enabled...
i  functions: ensuring required API pubsub.googleapis.com is enabled...
i  functions: ensuring required API storage.googleapis.com is enabled...
i  functions: generating the service identity for pubsub.googleapis.com...
i  functions: generating the service identity for eventarc.googleapis.com...

✔  Dry run complete!

Project Console: https://console.firebase.google.com/project/PROJECT_ID/overview
```

</details>

<details>
    <summary>testing with invalid filter `functions:func1,func2` - ok</summary>

```
$ node /Users/USERNAME/Desktop/firebase-tools/breaking-firebase-tools-16/firebase-tools/lib/bin/firebase.js deploy --dry-run --project PROJECT_ID --only functions:func1,func2

Error: "func2" is not a valid deploy target. Valid target prefixes are: database, storage, firestore, functions, hosting, remoteconfig, extensions, dataconnect, apphosting, auth, ailogic, run
```

</details>

### misc - Basic command tests - OK

Test if commands can be invoked as expected

<details>
    <summary>testing on currrent latest 15.40.0</summary>

1. Run `node list-commands.js` to generate the list of commands
2. Run `npm run test:test:loading-commands`

```
 PASS  ./commands.test.js (233.388 s)
  Test
    ✓ should be succeed with valid command: appcheck:debugtokens:create (2013 ms)
    ✓ should be succeed with valid command: appcheck:debugtokens:list (1736 ms)
    ✓ should be succeed with valid command: appcheck:debugtokens:prune (1834 ms)
    ✓ should be succeed with valid command: appcheck:debugtokens:delete (464 ms)
    ✓ should be succeed with valid command: appcheck:services:list (1547 ms)
    ✓ should be succeed with valid command: appcheck:services:get (508 ms)
    ✓ should be succeed with valid command: appcheck:services:set (510 ms)
    ✓ should be succeed with valid command: appcheck:providers:list (1624 ms)
    ✓ should be succeed with valid command: appcheck:providers:get (582 ms)
    ✓ should be succeed with valid command: appcheck:providers:set (608 ms)
    ✓ should be succeed with valid command: appcheck:apps:list (1682 ms)
    ✓ should be succeed with valid command: appdistribution:distribute (529 ms)
    ✓ should be succeed with valid command: appdistribution:testers:list (1658 ms)
    ✓ should be succeed with valid command: appdistribution:testers:add (1596 ms)
    ✓ should be succeed with valid command: appdistribution:testers:remove (1596 ms)
    ✓ should be succeed with valid command: appdistribution:groups:list (1551 ms)
    ✓ should be succeed with valid command: appdistribution:groups:create (469 ms)
    ✓ should be succeed with valid command: appdistribution:groups:delete (460 ms)
    ✓ should be succeed with valid command: appdistribution:group:list (1466 ms)
    ✓ should be succeed with valid command: appdistribution:group:create (466 ms)
    ✓ should be succeed with valid command: appdistribution:group:delete (460 ms)
    ✓ should be succeed with valid command: appdistribution:testcases:export (450 ms)
    ✓ should be succeed with valid command: appdistribution:testcases:import (444 ms)
    ✓ should be succeed with valid command: apptesting:execute (1622 ms)
    ✓ should be succeed with valid command: apps:create (1670 ms)
    ✓ should be succeed with valid command: apps:list (2023 ms)
    ✓ should be succeed with valid command: apps:init (1755 ms)
    ✓ should be succeed with valid command: apps:sdkconfig (1776 ms)
    ✓ should be succeed with valid command: apps:android:sha:list (560 ms)
    ✓ should be succeed with valid command: apps:android:sha:create (517 ms)
    ✓ should be succeed with valid command: apps:android:sha:delete (491 ms)
    ✓ should be succeed with valid command: auth:export (1779 ms)
    ✓ should be succeed with valid command: auth:import (1720 ms)
    ✓ should be succeed with valid command: crashlytics:setup (1692 ms)
    ✓ should be succeed with valid command: crashlytics:symbols:upload (503 ms)
    ✓ should be succeed with valid command: crashlytics:mappingfile:generateid (740 ms)
    ✓ should be succeed with valid command: crashlytics:mappingfile:upload (510 ms)
    ✓ should be succeed with valid command: crashlytics:sourcemap:upload (1708 ms)
    ✓ should be succeed with valid command: crashlytics:heapdumps:enable (1928 ms)
    ✓ should be succeed with valid command: crashlytics:heapdumps:disable (1592 ms)
    ✓ should be succeed with valid command: crashlytics:heapdumps:status (1544 ms)
    ✓ should be succeed with valid command: crashlytics:issues:get (528 ms)
    ✓ should be succeed with valid command: crashlytics:events:list (1603 ms)
    ✓ should be succeed with valid command: crashlytics:events:get (524 ms)
    ✓ should be succeed with valid command: crashlytics:reports:list (1602 ms)
    ✓ should be succeed with valid command: crashlytics:reports:get (499 ms)
    ✓ should be succeed with valid command: database:get (1039 ms)
    ✓ should be succeed with valid command: database:import (799 ms)
    ✓ should be succeed with valid command: database:instances:create (810 ms)
    ✓ should be succeed with valid command: database:instances:list (1905 ms)
    ✓ should be succeed with valid command: database:profile (2014 ms)
    ✓ should be succeed with valid command: database:push (792 ms)
    ✓ should be succeed with valid command: database:remove (838 ms)
    ✓ should be succeed with valid command: database:set (744 ms)
    ✓ should be succeed with valid command: database:settings:get (791 ms)
    ✓ should be succeed with valid command: database:settings:set (779 ms)
    ✓ should be succeed with valid command: database:update (786 ms)
    ✓ should be succeed with valid command: deploy (1512 ms)
    ✓ should be succeed with valid command: developerknowledge:answer (469 ms)
    ✓ should be succeed with valid command: developerknowledge:documents:get (442 ms)
    ✓ should be succeed with valid command: developerknowledge:documents:search (434 ms)
    ✓ should be succeed with valid command: emulators:exec (781 ms)
    ✓ should be succeed with valid command: emulators:export (789 ms)
    ✓ should be succeed with valid command: emulators:start (2013 ms)
    ✓ should be succeed with valid command: experiments:list (460 ms)
    ✓ should be succeed with valid command: experiments:describe (458 ms)
    ✓ should be succeed with valid command: experiments:enable (445 ms)
    ✓ should be succeed with valid command: experiments:disable (426 ms)
    ✓ should be succeed with valid command: ext (2016 ms)
    ✓ should be succeed with valid command: ext:configure (481 ms)
    ✓ should be succeed with valid command: ext:info (468 ms)
    ✓ should be succeed with valid command: ext:export (1557 ms)
    ✓ should be succeed with valid command: ext:install (1536 ms)
    ✓ should be succeed with valid command: ext:list (1499 ms)
    ✓ should be succeed with valid command: ext:uninstall (457 ms)
    ✓ should be succeed with valid command: ext:update (447 ms)
    ✓ should be succeed with valid command: ext:migrate (1347 ms)
    ✓ should be succeed with valid command: ext:sdk:install (785 ms)
    ✓ should be succeed with valid command: ext:dev:init (2020 ms)
    ✓ should be succeed with valid command: ext:dev:list (467 ms)
    ✓ should be succeed with valid command: ext:dev:register (751 ms)
    ✓ should be succeed with valid command: ext:dev:deprecate (487 ms)
    ✓ should be succeed with valid command: ext:dev:undeprecate (446 ms)
    ✓ should be succeed with valid command: ext:dev:upload (422 ms)
    ✓ should be succeed with valid command: ext:dev:usage (449 ms)
    ✓ should be succeed with valid command: firestore:delete (1994 ms)
    ✓ should be succeed with valid command: firestore:bulkdelete (1957 ms)
    ✓ should be succeed with valid command: firestore:indexes (1866 ms)
    ✓ should be succeed with valid command: firestore:locations (1885 ms)
    ✓ should be succeed with valid command: firestore:operations:cancel (792 ms)
    ✓ should be succeed with valid command: firestore:operations:describe (829 ms)
    ✓ should be succeed with valid command: firestore:operations:list (1071 ms)
    ✓ should be succeed with valid command: firestore:databases:list (2014 ms)
    ✓ should be succeed with valid command: firestore:databases:get (2019 ms)
    ✓ should be succeed with valid command: firestore:databases:create (787 ms)
    ✓ should be succeed with valid command: firestore:databases:update (937 ms)
    ✓ should be succeed with valid command: firestore:databases:delete (843 ms)
    ✓ should be succeed with valid command: firestore:databases:restore (1896 ms)
    ✓ should be succeed with valid command: firestore:databases:clone (805 ms)
    ✓ should be succeed with valid command: firestore:backups:schedules:list (2013 ms)
    ✓ should be succeed with valid command: firestore:backups:schedules:create (1957 ms)
    ✓ should be succeed with valid command: firestore:backups:schedules:update (791 ms)
    ✓ should be succeed with valid command: firestore:backups:schedules:delete (767 ms)
    ✓ should be succeed with valid command: firestore:backups:list (2013 ms)
    ✓ should be succeed with valid command: firestore:backups:get (807 ms)
    ✓ should be succeed with valid command: firestore:backups:delete (775 ms)
    ✓ should be succeed with valid command: functions:config:clone (703 ms)
    ✓ should be succeed with valid command: functions:config:export (1608 ms)
    ✓ should be succeed with valid command: functions:config:get (1602 ms)
    ✓ should be succeed with valid command: functions:config:set (728 ms)
    ✓ should be succeed with valid command: functions:config:unset (734 ms)
    ✓ should be succeed with valid command: functions:delete (1623 ms)
    ✓ should be succeed with valid command: functions:log (1587 ms)
    ✓ should be succeed with valid command: functions:shell (1069 ms)
    ✓ should be succeed with valid command: functions:list (1610 ms)
    ✓ should be succeed with valid command: functions:lifecycle:list (1013 ms)
    ✓ should be succeed with valid command: functions:lifecycle:run (850 ms)
    ✓ should be succeed with valid command: functions:secrets:access (672 ms)
    ✓ should be succeed with valid command: functions:secrets:destroy (547 ms)
    ✓ should be succeed with valid command: functions:secrets:get (533 ms)
    ✓ should be succeed with valid command: functions:secrets:describe (684 ms)
    ✓ should be succeed with valid command: functions:secrets:prune (1702 ms)
    ✓ should be succeed with valid command: functions:secrets:set (582 ms)
    ✓ should be succeed with valid command: functions:artifacts:setpolicy (2009 ms)
    ✓ should be succeed with valid command: functions:kits:install (1294 ms)
    ✓ should be succeed with valid command: functions:kits:uninstall (858 ms)
    ✓ should be succeed with valid command: functions:kits:list (937 ms)
    ✓ should be succeed with valid command: help (2027 ms)
    ✓ should be succeed with valid command: hosting:channel:create (818 ms)
    ✓ should be succeed with valid command: hosting:channel:delete (576 ms)
    ✓ should be succeed with valid command: hosting:channel:deploy (1482 ms)
    ✓ should be succeed with valid command: hosting:channel:list (767 ms)
    ✓ should be succeed with valid command: hosting:channel:open (766 ms)
    ✓ should be succeed with valid command: hosting:clone (567 ms)
    ✓ should be succeed with valid command: hosting:disable (2008 ms)
    ✓ should be succeed with valid command: hosting:sites:create (1712 ms)
    ✓ should be succeed with valid command: hosting:sites:delete (522 ms)
    ✓ should be succeed with valid command: hosting:sites:get (507 ms)
    ✓ should be succeed with valid command: hosting:sites:list (1812 ms)
    ✓ should be succeed with valid command: init (2017 ms)
    ✓ should be succeed with valid command: apphosting:backends:list (1736 ms)
    ✓ should be succeed with valid command: apphosting:backends:create (1783 ms)
    ✓ should be succeed with valid command: apphosting:backends:get (506 ms)
    ✓ should be succeed with valid command: apphosting:backends:delete (543 ms)
    ✓ should be succeed with valid command: apphosting:secrets:set (491 ms)
    ✓ should be succeed with valid command: apphosting:secrets:revokeaccess (533 ms)
    ✓ should be succeed with valid command: apphosting:secrets:grantaccess (579 ms)
    ✓ should be succeed with valid command: apphosting:secrets:describe (749 ms)
    ✓ should be succeed with valid command: apphosting:secrets:access (927 ms)
    ✓ should be succeed with valid command: apphosting:rollouts:create (674 ms)
    ✓ should be succeed with valid command: ailogic:providers:enable (591 ms)
    ✓ should be succeed with valid command: ailogic:providers:disable (517 ms)
    ✓ should be succeed with valid command: ailogic:providers:list (1959 ms)
    ✓ should be succeed with valid command: ailogic:config:get (1764 ms)
    ✓ should be succeed with valid command: ailogic:config:set (531 ms)
    ✓ should be succeed with valid command: ailogic:templates:list (1769 ms)
    ✓ should be succeed with valid command: ailogic:templates:get (536 ms)
    ✓ should be succeed with valid command: ailogic:templates:delete (627 ms)
    ✓ should be succeed with valid command: ailogic:templates:lock (526 ms)
    ✓ should be succeed with valid command: ailogic:templates:unlock (543 ms)
    ✓ should be succeed with valid command: login (1101 ms)
    ✓ should be succeed with valid command: login:add (808 ms)
    ✓ should be succeed with valid command: login:ci (810 ms)
    ✓ should be succeed with valid command: login:list (547 ms)
    ✓ should be succeed with valid command: login:use (518 ms)
    ✓ should be succeed with valid command: logout (570 ms)
    ✓ should be succeed with valid command: mcp (2014 ms)
    ✓ should be succeed with valid command: open (2011 ms)
    ✓ should be succeed with valid command: projects:addfirebase (1758 ms)
    ✓ should be succeed with valid command: projects:create (1740 ms)
    ✓ should be succeed with valid command: projects:list (2015 ms)
    ✓ should be succeed with valid command: remoteconfig:get (1708 ms)
    ✓ should be succeed with valid command: remoteconfig:rollback (1686 ms)
    ✓ should be succeed with valid command: remoteconfig:versions:list (1702 ms)
    ✓ should be succeed with valid command: remoteconfig:rollouts:get (514 ms)
    ✓ should be succeed with valid command: remoteconfig:rollouts:list (1892 ms)
    ✓ should be succeed with valid command: remoteconfig:rollouts:delete (589 ms)
    ✓ should be succeed with valid command: remoteconfig:experiments:get (525 ms)
    ✓ should be succeed with valid command: remoteconfig:experiments:list (1746 ms)
    ✓ should be succeed with valid command: remoteconfig:experiments:delete (569 ms)
    ✓ should be succeed with valid command: serve (1449 ms)
    ✓ should be succeed with valid command: setup:emulators:database (2015 ms)
    ✓ should be succeed with valid command: setup:emulators:firestore (2014 ms)
    ✓ should be succeed with valid command: setup:emulators:pubsub (2015 ms)
    ✓ should be succeed with valid command: setup:emulators:storage (2014 ms)
    ✓ should be succeed with valid command: setup:emulators:ui (2034 ms)
    ✓ should be succeed with valid command: setup:emulators:dataconnect (2038 ms)
    ✓ should be succeed with valid command: dataconnect:execute (1125 ms)
    ✓ should be succeed with valid command: dataconnect:services:list (1864 ms)
    ✓ should be succeed with valid command: dataconnect:sql:diff (1977 ms)
    ✓ should be succeed with valid command: dataconnect:sql:setup (1841 ms)
    ✓ should be succeed with valid command: dataconnect:sql:migrate (1884 ms)
    ✓ should be succeed with valid command: dataconnect:sql:grant (1775 ms)
    ✓ should be succeed with valid command: dataconnect:sql:shell (1842 ms)
    ✓ should be succeed with valid command: dataconnect:compile (1279 ms)
    ✓ should be succeed with valid command: dataconnect:sdk:generate (1357 ms)
    ✓ should be succeed with valid command: studio:export (817 ms)
    ✓ should be succeed with valid command: target (758 ms)
    ✓ should be succeed with valid command: target:apply (502 ms)
    ✓ should be succeed with valid command: target:clear (467 ms)
    ✓ should be succeed with valid command: target:remove (408 ms)
    ✓ should be succeed with valid command: use (1605 ms)
    ✓ should be error with fake command: inits (481 ms)
    ✓ should be error with fake command: noway (459 ms)
    ✓ should be error with fake command: thisisfake (396 ms)
    ✓ should be error with fake command: iseedeadpeople (468 ms)
```

</details>

<details>
    <summary>testing on next branch - ok</summary>

1. Run `node list-commands.js` to generate the list of commands
2. Run `npm run test:test:loading-commands`

```
 PASS  ./commands.test.js (241.168 s)
  Test
    ✓ should be succeed with valid command: appcheck:debugtokens:create (2016 ms)
    ✓ should be succeed with valid command: appcheck:debugtokens:list (1649 ms)
    ✓ should be succeed with valid command: appcheck:debugtokens:prune (1666 ms)
    ✓ should be succeed with valid command: appcheck:debugtokens:delete (574 ms)
    ✓ should be succeed with valid command: appcheck:services:list (1820 ms)
    ✓ should be succeed with valid command: appcheck:services:get (534 ms)
    ✓ should be succeed with valid command: appcheck:services:set (524 ms)
    ✓ should be succeed with valid command: appcheck:providers:list (1802 ms)
    ✓ should be succeed with valid command: appcheck:providers:get (526 ms)
    ✓ should be succeed with valid command: appcheck:providers:set (531 ms)
    ✓ should be succeed with valid command: appcheck:apps:list (1649 ms)
    ✓ should be succeed with valid command: appdistribution:distribute (541 ms)
    ✓ should be succeed with valid command: appdistribution:testers:list (1732 ms)
    ✓ should be succeed with valid command: appdistribution:testers:add (1701 ms)
    ✓ should be succeed with valid command: appdistribution:testers:remove (1788 ms)
    ✓ should be succeed with valid command: appdistribution:groups:list (1768 ms)
    ✓ should be succeed with valid command: appdistribution:groups:create (530 ms)
    ✓ should be succeed with valid command: appdistribution:groups:delete (512 ms)
    ✓ should be succeed with valid command: appdistribution:group:list (1762 ms)
    ✓ should be succeed with valid command: appdistribution:group:create (522 ms)
    ✓ should be succeed with valid command: appdistribution:group:delete (646 ms)
    ✓ should be succeed with valid command: appdistribution:testcases:export (589 ms)
    ✓ should be succeed with valid command: appdistribution:testcases:import (554 ms)
    ✓ should be succeed with valid command: apptesting:execute (1665 ms)
    ✓ should be succeed with valid command: apps:create (1658 ms)
    ✓ should be succeed with valid command: apps:list (1709 ms)
    ✓ should be succeed with valid command: apps:init (1719 ms)
    ✓ should be succeed with valid command: apps:sdkconfig (1729 ms)
    ✓ should be succeed with valid command: apps:android:sha:list (885 ms)
    ✓ should be succeed with valid command: apps:android:sha:create (663 ms)
    ✓ should be succeed with valid command: apps:android:sha:delete (967 ms)
    ✓ should be succeed with valid command: auth:export (2012 ms)
    ✓ should be succeed with valid command: auth:import (2013 ms)
    ✓ should be succeed with valid command: crashlytics:setup (2013 ms)
    ✓ should be succeed with valid command: crashlytics:symbols:upload (660 ms)
    ✓ should be succeed with valid command: crashlytics:mappingfile:generateid (890 ms)
    ✓ should be succeed with valid command: crashlytics:mappingfile:upload (563 ms)
    ✓ should be succeed with valid command: crashlytics:sourcemap:upload (1724 ms)
    ✓ should be succeed with valid command: crashlytics:heapdumps:enable (1978 ms)
    ✓ should be succeed with valid command: crashlytics:heapdumps:disable (1932 ms)
    ✓ should be succeed with valid command: crashlytics:heapdumps:status (1709 ms)
    ✓ should be succeed with valid command: crashlytics:issues:get (552 ms)
    ✓ should be succeed with valid command: crashlytics:events:list (1611 ms)
    ✓ should be succeed with valid command: crashlytics:events:get (706 ms)
    ✓ should be succeed with valid command: crashlytics:reports:list (2011 ms)
    ✓ should be succeed with valid command: crashlytics:reports:get (602 ms)
    ✓ should be succeed with valid command: database:get (1339 ms)
    ✓ should be succeed with valid command: database:import (981 ms)
    ✓ should be succeed with valid command: database:instances:create (953 ms)
    ✓ should be succeed with valid command: database:instances:list (1982 ms)
    ✓ should be succeed with valid command: database:profile (2013 ms)
    ✓ should be succeed with valid command: database:push (913 ms)
    ✓ should be succeed with valid command: database:remove (890 ms)
    ✓ should be succeed with valid command: database:set (843 ms)
    ✓ should be succeed with valid command: database:settings:get (816 ms)
    ✓ should be succeed with valid command: database:settings:set (867 ms)
    ✓ should be succeed with valid command: database:update (1077 ms)
    ✓ should be succeed with valid command: deploy (1315 ms)
    ✓ should be succeed with valid command: developerknowledge:answer (491 ms)
    ✓ should be succeed with valid command: developerknowledge:documents:get (480 ms)
    ✓ should be succeed with valid command: developerknowledge:documents:search (500 ms)
    ✓ should be succeed with valid command: emulators:exec (839 ms)
    ✓ should be succeed with valid command: emulators:export (828 ms)
    ✓ should be succeed with valid command: emulators:start (2012 ms)
    ✓ should be succeed with valid command: experiments:list (502 ms)
    ✓ should be succeed with valid command: experiments:describe (474 ms)
    ✓ should be succeed with valid command: experiments:enable (553 ms)
    ✓ should be succeed with valid command: experiments:disable (492 ms)
    ✓ should be succeed with valid command: ext (2015 ms)
    ✓ should be succeed with valid command: ext:configure (735 ms)
    ✓ should be succeed with valid command: ext:info (501 ms)
    ✓ should be succeed with valid command: ext:export (1546 ms)
    ✓ should be succeed with valid command: ext:install (1628 ms)
    ✓ should be succeed with valid command: ext:list (1651 ms)
    ✓ should be succeed with valid command: ext:uninstall (511 ms)
    ✓ should be succeed with valid command: ext:update (503 ms)
    ✓ should be succeed with valid command: ext:migrate (1314 ms)
    ✓ should be succeed with valid command: ext:sdk:install (850 ms)
    ✓ should be succeed with valid command: ext:dev:init (2028 ms)
    ✓ should be succeed with valid command: ext:dev:list (485 ms)
    ✓ should be succeed with valid command: ext:dev:register (783 ms)
    ✓ should be succeed with valid command: ext:dev:deprecate (550 ms)
    ✓ should be succeed with valid command: ext:dev:undeprecate (570 ms)
    ✓ should be succeed with valid command: ext:dev:upload (484 ms)
    ✓ should be succeed with valid command: ext:dev:usage (482 ms)
    ✓ should be succeed with valid command: firestore:delete (2009 ms)
    ✓ should be succeed with valid command: firestore:bulkdelete (2019 ms)
    ✓ should be succeed with valid command: firestore:indexes (1979 ms)
    ✓ should be succeed with valid command: firestore:locations (2022 ms)
    ✓ should be succeed with valid command: firestore:operations:cancel (939 ms)
    ✓ should be succeed with valid command: firestore:operations:describe (801 ms)
    ✓ should be succeed with valid command: firestore:operations:list (1124 ms)
    ✓ should be succeed with valid command: firestore:databases:list (2014 ms)
    ✓ should be succeed with valid command: firestore:databases:get (2014 ms)
    ✓ should be succeed with valid command: firestore:databases:create (821 ms)
    ✓ should be succeed with valid command: firestore:databases:update (814 ms)
    ✓ should be succeed with valid command: firestore:databases:delete (776 ms)
    ✓ should be succeed with valid command: firestore:databases:restore (1933 ms)
    ✓ should be succeed with valid command: firestore:databases:clone (810 ms)
    ✓ should be succeed with valid command: firestore:backups:schedules:list (2013 ms)
    ✓ should be succeed with valid command: firestore:backups:schedules:create (1945 ms)
    ✓ should be succeed with valid command: firestore:backups:schedules:update (901 ms)
    ✓ should be succeed with valid command: firestore:backups:schedules:delete (814 ms)
    ✓ should be succeed with valid command: firestore:backups:list (2012 ms)
    ✓ should be succeed with valid command: firestore:backups:get (823 ms)
    ✓ should be succeed with valid command: firestore:backups:delete (883 ms)
    ✓ should be succeed with valid command: functions:config:clone (833 ms)
    ✓ should be succeed with valid command: functions:config:export (1643 ms)
    ✓ should be succeed with valid command: functions:config:get (1575 ms)
    ✓ should be succeed with valid command: functions:config:set (734 ms)
    ✓ should be succeed with valid command: functions:config:unset (769 ms)
    ✓ should be succeed with valid command: functions:delete (1645 ms)
    ✓ should be succeed with valid command: functions:log (1588 ms)
    ✓ should be succeed with valid command: functions:shell (1142 ms)
    ✓ should be succeed with valid command: functions:list (1688 ms)
    ✓ should be succeed with valid command: functions:lifecycle:list (844 ms)
    ✓ should be succeed with valid command: functions:lifecycle:run (770 ms)
    ✓ should be succeed with valid command: functions:secrets:access (541 ms)
    ✓ should be succeed with valid command: functions:secrets:destroy (464 ms)
    ✓ should be succeed with valid command: functions:secrets:get (520 ms)
    ✓ should be succeed with valid command: functions:secrets:describe (471 ms)
    ✓ should be succeed with valid command: functions:secrets:prune (1646 ms)
    ✓ should be succeed with valid command: functions:secrets:set (511 ms)
    ✓ should be succeed with valid command: functions:artifacts:setpolicy (1605 ms)
    ✓ should be succeed with valid command: functions:kits:install (1148 ms)
    ✓ should be succeed with valid command: functions:kits:uninstall (815 ms)
    ✓ should be succeed with valid command: functions:kits:list (795 ms)
    ✓ should be succeed with valid command: help (1492 ms)
    ✓ should be succeed with valid command: hosting:channel:create (782 ms)
    ✓ should be succeed with valid command: hosting:channel:delete (483 ms)
    ✓ should be succeed with valid command: hosting:channel:deploy (1254 ms)
    ✓ should be succeed with valid command: hosting:channel:list (809 ms)
    ✓ should be succeed with valid command: hosting:channel:open (884 ms)
    ✓ should be succeed with valid command: hosting:clone (737 ms)
    ✓ should be succeed with valid command: hosting:disable (2010 ms)
    ✓ should be succeed with valid command: hosting:sites:create (1917 ms)
    ✓ should be succeed with valid command: hosting:sites:delete (633 ms)
    ✓ should be succeed with valid command: hosting:sites:get (526 ms)
    ✓ should be succeed with valid command: hosting:sites:list (1741 ms)
    ✓ should be succeed with valid command: init (1529 ms)
    ✓ should be succeed with valid command: apphosting:backends:list (1698 ms)
    ✓ should be succeed with valid command: apphosting:backends:create (1807 ms)
    ✓ should be succeed with valid command: apphosting:backends:get (503 ms)
    ✓ should be succeed with valid command: apphosting:backends:delete (676 ms)
    ✓ should be succeed with valid command: apphosting:secrets:set (527 ms)
    ✓ should be succeed with valid command: apphosting:secrets:revokeaccess (484 ms)
    ✓ should be succeed with valid command: apphosting:secrets:grantaccess (500 ms)
    ✓ should be succeed with valid command: apphosting:secrets:describe (490 ms)
    ✓ should be succeed with valid command: apphosting:secrets:access (486 ms)
    ✓ should be succeed with valid command: apphosting:rollouts:create (486 ms)
    ✓ should be succeed with valid command: ailogic:providers:enable (482 ms)
    ✓ should be succeed with valid command: ailogic:providers:disable (476 ms)
    ✓ should be succeed with valid command: ailogic:providers:list (1609 ms)
    ✓ should be succeed with valid command: ailogic:config:get (1589 ms)
    ✓ should be succeed with valid command: ailogic:config:set (471 ms)
    ✓ should be succeed with valid command: ailogic:templates:list (1603 ms)
    ✓ should be succeed with valid command: ailogic:templates:get (688 ms)
    ✓ should be succeed with valid command: ailogic:templates:delete (579 ms)
    ✓ should be succeed with valid command: ailogic:templates:lock (504 ms)
    ✓ should be succeed with valid command: ailogic:templates:unlock (700 ms)
    ✓ should be succeed with valid command: login (1009 ms)
    ✓ should be succeed with valid command: login:add (941 ms)
    ✓ should be succeed with valid command: login:ci (857 ms)
    ✓ should be succeed with valid command: login:list (581 ms)
    ✓ should be succeed with valid command: login:use (664 ms)
    ✓ should be succeed with valid command: logout (662 ms)
    ✓ should be succeed with valid command: mcp (2028 ms)
    ✓ should be succeed with valid command: open (2012 ms)
    ✓ should be succeed with valid command: projects:addfirebase (1954 ms)
    ✓ should be succeed with valid command: projects:create (1892 ms)
    ✓ should be succeed with valid command: projects:list (2019 ms)
    ✓ should be succeed with valid command: remoteconfig:get (1863 ms)
    ✓ should be succeed with valid command: remoteconfig:rollback (1817 ms)
    ✓ should be succeed with valid command: remoteconfig:versions:list (1814 ms)
    ✓ should be succeed with valid command: remoteconfig:rollouts:get (623 ms)
    ✓ should be succeed with valid command: remoteconfig:rollouts:list (1897 ms)
    ✓ should be succeed with valid command: remoteconfig:rollouts:delete (595 ms)
    ✓ should be succeed with valid command: remoteconfig:experiments:get (560 ms)
    ✓ should be succeed with valid command: remoteconfig:experiments:list (1940 ms)
    ✓ should be succeed with valid command: remoteconfig:experiments:delete (650 ms)
    ✓ should be succeed with valid command: serve (1478 ms)
    ✓ should be succeed with valid command: setup:emulators:database (2018 ms)
    ✓ should be succeed with valid command: setup:emulators:firestore (2017 ms)
    ✓ should be succeed with valid command: setup:emulators:pubsub (2021 ms)
    ✓ should be succeed with valid command: setup:emulators:storage (2015 ms)
    ✓ should be succeed with valid command: setup:emulators:ui (2018 ms)
    ✓ should be succeed with valid command: setup:emulators:dataconnect (2016 ms)
    ✓ should be succeed with valid command: dataconnect:execute (1294 ms)
    ✓ should be succeed with valid command: dataconnect:services:list (2014 ms)
    ✓ should be succeed with valid command: dataconnect:sql:diff (2012 ms)
    ✓ should be succeed with valid command: dataconnect:sql:setup (2013 ms)
    ✓ should be succeed with valid command: dataconnect:sql:migrate (2014 ms)
    ✓ should be succeed with valid command: dataconnect:sql:grant (1861 ms)
    ✓ should be succeed with valid command: dataconnect:sql:shell (1862 ms)
    ✓ should be succeed with valid command: dataconnect:compile (1232 ms)
    ✓ should be succeed with valid command: dataconnect:sdk:generate (1309 ms)
    ✓ should be succeed with valid command: studio:export (781 ms)
    ✓ should be succeed with valid command: target (898 ms)
    ✓ should be succeed with valid command: target:apply (516 ms)
    ✓ should be succeed with valid command: target:clear (569 ms)
    ✓ should be succeed with valid command: target:remove (637 ms)
    ✓ should be succeed with valid command: use (1759 ms)
    ✓ should be error with fake command: inits (584 ms)
    ✓ should be error with fake command: noway (521 ms)
    ✓ should be error with fake command: thisisfake (528 ms)
    ✓ should be error with fake command: iseedeadpeople (508 ms)
```

</details>

### Test Firepit buils - TODO
