// .dashboards — C4 model as code (Structurizr DSL): the systems and how they interact. Source of truth for the board beside it.
// As-is at .dashboards feat/issue-4-repository-foundation d1d9303 (2026-12-20). dashboards-js is built as an empty package with its test sets, its type check and its job in continuous integration; its code and the contract are planned. Code is authoritative on any conflict.
workspace ".dashboards" "One repository for dashboards, apart from any one way of drawing them: the foundation and an empty JavaScript package are built, the contract and the modules' code planned." {

    !identifiers hierarchical

    model {
        dev = person "Contributor" "Changes the repository through a push or a pull request to main."
        gha = softwareSystem "GitHub Actions" "Runs the repository's workflow on a fresh Linux runner and a fresh Windows runner." "External"
        repo = softwareSystem ".dashboards" "One repository for dashboards, apart from any one way of drawing them." {
            js = container "dashboards-js" "Module 1: the abstractions of dashboards in JavaScript. Built so far: a private package with no source file, six test sets, a type check over JSDoc and a job in continuous integration." "JavaScript (ES modules) · Node 22.12.0 or later · 0.1.0-SNAPSHOT" {
                manifest = component "Package manifest" "package.json and its lock file: the package @spartanlaboratories/dashboards, private, ES modules, no dependency at run time, the test scripts and the typecheck script, TypeScript 7.1.2 and @types/node 22.20.8 pinned exactly." "npm package · lockfileVersion 3" "Internal"
                sets = component "Test sets" "Six folders under test/, each run by its own script and all six by npm test, with Node alone: gating holds three test files, fifteen cases on the package's own files; component, integration, deterministic, e2e and nonfunctional hold none yet." "node --test" "Internal"
                typecheck = component "Type check" "tsconfig.json: TypeScript checks the JSDoc of src/, bin/ and test/ strictly and emits nothing; run by npm run typecheck after npm ci." "TypeScript 7.1.2 · tsc -p ." "Internal"
                ci = component "Continuous integration job" ".github/workflows/ci.yml: the job dashboards-js in two runs, Linux and Windows, at Node 22.12.0, on every push and pull request to main; the test sets in both, the install and the type check on Windows." "GitHub Actions workflow" "Internal"
                elements = component "Elements" "Builds a board's element tree and checks a tree against the contract." "JavaScript" "Planned"
                kinds = component "Board kinds" "Names each kind of board and the data documents it is made from." "JavaScript" "Planned"
                boards = component "Board definitions" "Each turns one kind of board's data into its element tree." "JavaScript" "Planned"
                preview = component "Preview" "Draws any element tree as one plain, self-contained HTML file." "JavaScript" "Planned"
                tooling = component "Tooling" "Runs the module's systems from the command line, and the one built file that carries all of module 1." "JavaScript · command line" "Planned"
            }
            contract = container "The contract" "The form of the documents the modules exchange or are held to, as data: the schemas, the token sets and the palette, and the fixtures. Its folder holds only its README." "JSON Schema · data only" "Planned"
        }
        dev -> repo.js "Pushes changes to, and opens pull requests on"
        gha -> repo.js.ci "Runs, for every push and pull request to main"
        repo.js.ci -> repo.js.sets "Runs npm test in both runs"
        repo.js.ci -> repo.js.typecheck "Runs npm ci, then npm run typecheck, on Windows"
        repo.js.sets -> repo.js.manifest "Gating tests read the manifest, the lock file and tsconfig.json"
        repo.js.typecheck -> repo.js.manifest "Installs the pinned compiler from the lock file"
        repo.js.elements -> repo.contract "Checks a tree against the schemas (planned)"
        repo.js.boards -> repo.js.elements "Builds trees with (planned)"
        repo.js.boards -> repo.js.kinds "Registers with (planned)"
        repo.js.preview -> repo.js.elements "Draws the trees of (planned)"
        repo.js.tooling -> repo.js.boards "Runs (planned)"
        repo.js.tooling -> repo.js.preview "Runs (planned)"
    }

    views {
        systemContext repo "Context" ".dashboards and who touches it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The systems in the repository: dashboards-js built as an empty package, the contract planned." {
            include *
            autoLayout lr
        }
        component repo.js "Module1" "dashboards-js: its manifest, test sets, type check and job in continuous integration built, its five code systems planned." {
            include *
            autoLayout lr
        }
        dynamic repo.js "CiRun" "A run of continuous integration on a push or pull request to main, as built." {
            gha -> repo.js.ci "Starts the Linux and the Windows run"
            repo.js.ci -> repo.js.sets "npm test, nothing installed"
            repo.js.ci -> repo.js.typecheck "npm ci, then npm run typecheck (Windows)"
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
