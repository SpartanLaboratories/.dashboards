// .dashboards — C4 model as code (Structurizr DSL): the systems and how they interact. Source of truth for the board beside it.
// As-is at .dashboards fix/issue-69-board-words f7a385e (2026-12-29). dashboards-js is built as a package with its five code systems, Elements, Board kinds, Board definitions with those of the three kinds of board, the Preview and the Tooling with its two commands and the build of the one built file, its test sets, its type check and its job in continuous integration; the contract is built as data. Code is authoritative on any conflict.
workspace ".dashboards" "One repository for dashboards, apart from any one way of drawing them: the contract and the five code systems of the JavaScript package are built, with three kinds of board, a repository's work board, an organization's and an issue's; the other modules' code is planned." {

    !identifiers hierarchical

    model {
        dev = person "Contributor" "Changes the repository through a push or a pull request to main."
        caller = person "JavaScript caller" "Code that builds a board's elements, checks a document of them or adds a kind of board, through the package's one entry point."
        viewer = person "Person at a terminal" "Runs a command of the package, and opens the page it wrote in a browser."
        gha = softwareSystem "GitHub Actions" "Runs the repository's workflow on a fresh Linux runner and a fresh Windows runner." "External"
        spartanui = softwareSystem "SpartanUI" "The organization's repository whose docs/nomenclature/ui.md names the elements of the boards." "External"
        repo = softwareSystem ".dashboards" "One repository for dashboards, apart from any one way of drawing them." {
            js = container "dashboards-js" "Module 1: the abstractions of dashboards in JavaScript. Built so far: Elements and Board kinds behind one entry point, the definitions of the three kinds of board in the registry it exports, the Preview, reached by the Tooling's preview command, and the Tooling, in a private package with six test sets, a type check over JSDoc and a job in continuous integration." "JavaScript (ES modules) · Node 22.12.0 or later · 0.1.0-SNAPSHOT" {
                manifest = component "Package manifest" "package.json and its lock file: the package @spartanlaboratories/dashboards, private, ES modules, one export path, src/index.js, no dependency at run time, the program's name, the test scripts, the typecheck script and the build script; three development dependencies pinned exactly, TypeScript 7.1.2, @types/node 22.20.8 and Ajv 8.20.0, nine packages in all once installed." "npm package · lockfileVersion 3" "Internal"
                sets = component "Test sets" "Six folders under test/, each run by its own script and all six by npm test, after npm ci: 208 test files, 1,488 cases. gating holds 33 files, component 120, integration four, one of which reads a SpartanUI checkout where one stands, deterministic 39, e2e five, which run the program and the built file, and nonfunctional seven." "node --test · Ajv 8.20.0" "Internal"
                typecheck = component "Type check" "tsconfig.json: TypeScript checks the JSDoc of src/, bin/, scripts/ and test/ strictly and emits nothing; run by npm run typecheck after npm ci." "TypeScript 7.1.2 · tsc -p ." "Internal"
                ci = component "Continuous integration job" ".github/workflows/ci.yml: the job dashboards-js in two runs, Linux and Windows, at Node 22.12.0, on every push and pull request to main; the install, the test sets and the built file in both, the type check on Windows once the install has passed." "GitHub Actions workflow" "Internal"
                elements = component "Elements" "Builds a board's elements as frozen plain values and checks a parsed document of them against the contract. The constructors, validate and ruleProblem are public; the forms and the builder are not." "src/elements/ · 16 files" "Public"
                kinds = component "Board kinds" "The registry a kind of board is added to, with the documents each reads, and the outcome a kind's code returns. The registry it ships holds the repository work board, the org work board and the issue board." "src/kinds/ · 5 files" "Public"
                boards = component "Board definitions" "Each turns one kind of board's data into its elements, or gives every problem of the data. The repository work board's, the org work board's and the issue board's are built, the last with every Tab of the HTML board but Source." "src/boards/ · 90 files" "Internal"
                preview = component "Preview" "Draws any valid document of a board's elements as one plain, self-contained HTML file to look at, each element by its kind alone. It reads no file." "src/preview/ · 15 files" "Internal"
                tooling = component "Tooling" "Runs the module's systems from the command line. Its elements command makes a board's data into its document, its preview command draws a document, and its build makes the one file that carries all of module 1." "src/cli/, bin/, scripts/ · 11 files" "Public"
            }
            contract = container "The contract" "The form of the documents the modules exchange or are held to, as data: the JSON Schemas board-elements/1, board-index/1 and board-tokens/1, the token document, the documents to test against with their records, twenty-three fixture boards with the tree expected of each, and a pinned copy of SpartanUI's vocabulary. No code and no version line: a schema's major is its version." "JSON Schema 2020-12 · data only"
        }
        dev -> repo.js "Pushes changes to, and opens pull requests on"
        gha -> repo.js.ci "Runs, for every push and pull request to main"
        repo.js.ci -> repo.js.manifest "Runs npm ci in both runs"
        repo.js.ci -> repo.js.sets "Runs npm test in both runs, after the install"
        repo.js.ci -> repo.js.tooling "Makes the built file with, in both runs, after the test sets"
        repo.js.ci -> repo.js.typecheck "Runs npm run typecheck on Windows, once the install has passed"
        repo.js.sets -> repo.js.manifest "Gating tests read the manifest, the lock file and tsconfig.json; the contract's tests import Ajv"
        repo.js.sets -> repo.contract "Read the schemas, the token document, the documents to test against and the pinned copy, as files"
        repo.js.sets -> spartanui "The integration case reads docs/nomenclature/ui.md of a checkout beside this one, where one stands"
        repo.contract -> spartanui "Holds a copy of its docs/nomenclature/ui.md, pinned by commit and SHA-256"
        repo.js.typecheck -> repo.js.manifest "Takes the pinned compiler from the install"
        caller -> repo.js.elements "Builds elements and checks documents with"
        caller -> repo.js.kinds "Adds and finds kinds of board with"
        repo.js.elements -> repo.contract "Holds a copy of board-elements/1's names, patterns and forms, which gating tests hold equal; reads no file of it"
        repo.js.kinds -> repo.contract "Holds a copy of its three board kind ids, which a gating test holds equal"
        repo.js.elements -> repo.js.kinds "Takes the board kind ids from"
        repo.js.kinds -> repo.js.elements "Takes the check of a problem's place, the refusals' words and the types from"
        repo.js.sets -> repo.js.elements "Tests, 142 cases"
        repo.js.sets -> repo.js.kinds "Tests, 28 cases"
        repo.js.sets -> repo.js.boards "Tests, 916 cases"
        repo.js.sets -> repo.js.preview "Tests, 235 cases"
        repo.js.sets -> repo.js.tooling "Tests, 91 cases"
        repo.js.typecheck -> repo.js.elements "Checks the JSDoc of"
        repo.js.typecheck -> repo.js.kinds "Checks the JSDoc of"
        repo.js.typecheck -> repo.js.boards "Checks the JSDoc of"
        repo.js.typecheck -> repo.js.preview "Checks the JSDoc of"
        repo.js.typecheck -> repo.js.tooling "Checks the JSDoc of"
        viewer -> repo.js.tooling "Runs the commands of, and makes the built file with"
        repo.js.tooling -> repo.js.elements "Validates each document with"
        repo.js.tooling -> repo.js.kinds "Finds the kind that reads a board's data, and makes its document, with"
        repo.js.tooling -> repo.js.preview "Draws the page with, and prints through"
        repo.js.preview -> repo.js.elements "Reads the elements of a document and the forms of their kinds with"
        repo.js.preview -> repo.contract "Holds a copy of the 43 tones' colours, which a gating test holds equal"
        repo.js.boards -> repo.js.elements "Builds elements with, and words its problems through"
        repo.js.boards -> repo.js.kinds "Returns a tree or its problems through"
        repo.js.kinds -> repo.js.boards "Holds the three kinds of board of, in the registry it ships"
    }

    views {
        systemContext repo "Context" ".dashboards and who touches it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems in the repository: dashboards-js, built with its five code systems, and the contract, built as data." {
            include *
            autoLayout lr
        }
        component repo.js "Module1" "dashboards-js as built: Elements, Board kinds, the Board definitions, the Preview, the Tooling, the manifest, the test sets, the type check and the job in continuous integration." {
            include *
            autoLayout lr
        }
        dynamic repo.js "CiRun" "A run of continuous integration on a push or pull request to main, as built." {
            gha -> repo.js.ci "Starts the Linux and the Windows run"
            repo.js.ci -> repo.js.manifest "npm ci, in both runs"
            repo.js.ci -> repo.js.sets "npm test, in both runs"
            repo.js.sets -> repo.contract "The contract's tests read its files"
            repo.js.ci -> repo.js.tooling "npm run build, in both runs"
            repo.js.ci -> repo.js.typecheck "npm run typecheck (Windows)"
            autoLayout lr
        }
        styles {
            element "Person"          { shape person  background #08427b color #ffffff }
            element "Software System" { background #1168bd color #ffffff }
            element "External"        { background #999999 color #ffffff }
            element "Container"       { background #438dd5 color #ffffff }
            element "Component"       { background #85bbf0 color #000000 }
            element "Internal"        { background #c6dcf5 color #000000 }
            element "Standalone"      { background #eeeeee color #000000 border dotted }
            element "Planned"         { background #ffffff color #666666 border dashed opacity 60 }
        }
    }
}
