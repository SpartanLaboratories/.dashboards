// dashboards-js-tooling — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at .dashboards feat/issue-7-js-preview 7aa0eee (2026-12-25), the Tooling inside dashboards-js 0.1.0-SNAPSHOT (private, unreleased). Code is authoritative on any conflict.
workspace ".dashboards" "One repository for dashboards, apart from any one way of drawing them; the Tooling is part of its JavaScript package, dashboards-js." {

    !identifiers hierarchical

    model {
        person = person "Person at a terminal" "Runs a command of the package, or a script that reads its exit code."
        repo = softwareSystem ".dashboards" "One repository for dashboards, apart from any one way of drawing them." {
            tooling = container "Tooling" "Runs the module's systems from the command line. Its preview command is built; its elements command and the one built file are planned." "dashboards-js · src/cli/, bin/ · JavaScript" "Public" {
                // ---- built ----
                program = component "Program" "bin/dashboards.js: runs the command line, writes what it returns and sets the exit code." "program" "Public"
                previewcmd = component "preview command" "preview <document> --out <page>: a document read, validated and written as one page." "command" "Public"
                runner = component "Runner" "run and COMMANDS: the command a line's first word names, and the program's usage." "module" "Internal"
                arguments = component "Arguments" "readArguments: a command's part of the line, read strictly by Node's own parseArgs." "module" "Internal"
                results = component "Results" "done, fileRefused and lineRefused: the exit codes 0, 1 and 2 with their words; codeOf, which tells a fault from a defect." "2 modules" "Internal"
                files = component "Files" "readJsonFile, strict UTF-8 and JSON; replaceFile, a new file or over one of the command's own." "module" "Internal"
                // ---- planned, not built ----
                elementscmd = component "elements command" "One board's data into its elements document." "planned" "Public,Planned"
                builtfile = component "Built file" "One file that carries all of module 1, to run or to require." "planned" "Public,Planned"
            }
            preview = container "Preview" "Draws any valid board-elements/1 document as one HTML file to look at." "dashboards-js · src/preview/ · JavaScript" "Internal"
            elements = container "Elements" "Builds a board's elements as frozen plain values and checks a document of them against the contract." "dashboards-js · src/elements/ · JavaScript" "Public"
        }
        person -> repo.tooling.program "Starts, and reads the exit code of"
        repo.tooling.program -> repo.tooling.runner "Hands the line to"
        repo.tooling.runner -> repo.tooling.previewcmd "Runs"
        repo.tooling.runner -> repo.tooling.results "Ends a line it does not take with"
        repo.tooling.previewcmd -> repo.tooling.arguments "Reads its line with"
        repo.tooling.previewcmd -> repo.tooling.files "Reads the document and writes the page with"
        repo.tooling.previewcmd -> repo.tooling.results "Ends with"
        repo.tooling.arguments -> repo.tooling.results "Tells a refused line from a defect with"
        repo.tooling.files -> repo.tooling.results "Tells a file's fault from a defect with"
        repo.tooling.previewcmd -> repo.elements "Validates the document with"
        repo.tooling.previewcmd -> repo.preview "Draws the page with"
        repo.tooling.results -> repo.preview "Writes each line through the plain text of"
        repo.preview -> repo.elements "Reads the elements of a document with"
        // ---- planned: every relationship below has a planned end ----
        repo.tooling.runner -> repo.tooling.elementscmd "Will run"
        repo.tooling.elementscmd -> repo.tooling.arguments "Will read its line with"
        repo.tooling.elementscmd -> repo.tooling.files "Will read a board's data with"
    }

    views {
        systemContext repo "Context" ".dashboards and the person who runs a command of it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The Tooling and the two systems its one command runs." {
            include *
            autoLayout lr
        }
        component repo.tooling "Components" "The Tooling as built; the elements command and the built file are drawn dashed." {
            include *
            autoLayout tb
        }
        dynamic repo.tooling "PreviewRun" "A page written by the preview command, as built." {
            person -> repo.tooling.program "preview <document> --out <page>"
            repo.tooling.program -> repo.tooling.runner "run(the line)"
            repo.tooling.runner -> repo.tooling.previewcmd "the command, given the rest"
            repo.tooling.previewcmd -> repo.tooling.files "readJsonFile(document)"
            repo.tooling.previewcmd -> repo.elements "validate(value)"
            repo.tooling.previewcmd -> repo.preview "previewPage(document)"
            repo.tooling.previewcmd -> repo.tooling.files "replaceFile(page, text, PAGE_START)"
            repo.tooling.program -> person "wrote <page>, exit code 0"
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
