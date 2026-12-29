// dashboards-js-tooling — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at .dashboards feat/issue-12-js-tooling 0a0f9b1 (2026-12-29), the Tooling inside dashboards-js 0.1.0-SNAPSHOT (private, unreleased). Code is authoritative on any conflict.
workspace ".dashboards" "One repository for dashboards, apart from any one way of drawing them; the Tooling is part of its JavaScript package, dashboards-js." {

    !identifiers hierarchical

    model {
        person = person "Person at a terminal" "Runs a command of the package, or a script that reads its exit code."
        repo = softwareSystem ".dashboards" "One repository for dashboards, apart from any one way of drawing them." {
            tooling = container "Tooling" "Runs the module's systems from the command line. Two commands, elements and preview, and the build of the one file that carries all of module 1." "dashboards-js · src/cli/, bin/, scripts/ · JavaScript" "Public" {
                program = component "Program" "bin/dashboards.js: runs the command line, writes what it returns and sets the exit code." "program" "Public"
                elementscmd = component "elements command" "elements <data> --out <document>: a board's data read, made into its document by the kind that reads it, validated and written on one line." "command" "Public"
                previewcmd = component "preview command" "preview <document> --out <page>: a document read, validated and written as one page." "command" "Public"
                runner = component "Runner" "run and COMMANDS: the command a line's first word names, and the program's usage." "module" "Internal"
                arguments = component "Arguments" "readArguments: a command's part of the line, read strictly by Node's own parseArgs." "module" "Internal"
                results = component "Results" "done, fileRefused and lineRefused: the exit codes 0, 1 and 2 with their words; codeOf, which tells a fault from a defect." "2 modules" "Internal"
                problems = component "Problem line" "problemLine: a problem of a document or of a board's data, as the one line both commands print." "module" "Internal"
                files = component "Files" "readJsonFile, strict UTF-8 and JSON; replaceFile, a new file or over one of the command's own." "module" "Internal"
                build = component "Build" "scripts/build.js and built-file.js: the text of the built file made from the package's own modules with Node alone, compiled and written." "2 scripts" "Standalone"
                builtfile = component "Built file" "dist/dashboards-js.cjs, made on demand and in no commit: all of module 1 as one CommonJS file, to run as the program or to require." "CommonJS script" "Public"
            }
            preview = container "Preview" "Draws any valid board-elements/1 document as one HTML file to look at." "dashboards-js · src/preview/ · JavaScript" "Internal"
            kinds = container "Board kinds" "Holds the kinds of board the package ships, whose code in Board definitions makes a board's data into its document, and finds the one that reads a document." "dashboards-js · src/kinds/ · JavaScript" "Public"
            elements = container "Elements" "Builds a board's elements as frozen plain values and checks a document of them against the contract." "dashboards-js · src/elements/ · JavaScript" "Public"
        }
        person -> repo.tooling.program "Starts, and reads the exit code of"
        person -> repo.tooling.builtfile "Runs, or requires in a script of their own"
        person -> repo.tooling.build "Makes the built file with"
        repo.tooling.program -> repo.tooling.runner "Hands the line to"
        repo.tooling.runner -> repo.tooling.elementscmd "Runs"
        repo.tooling.runner -> repo.tooling.previewcmd "Runs"
        repo.tooling.runner -> repo.tooling.results "Ends a line it does not take with"
        repo.tooling.elementscmd -> repo.tooling.arguments "Reads its line with"
        repo.tooling.elementscmd -> repo.tooling.files "Reads the data and writes the document with"
        repo.tooling.elementscmd -> repo.tooling.problems "Words each problem with"
        repo.tooling.elementscmd -> repo.tooling.results "Ends with"
        repo.tooling.previewcmd -> repo.tooling.arguments "Reads its line with"
        repo.tooling.previewcmd -> repo.tooling.files "Reads the document and writes the page with"
        repo.tooling.previewcmd -> repo.tooling.problems "Words each problem with"
        repo.tooling.previewcmd -> repo.tooling.results "Ends with"
        repo.tooling.arguments -> repo.tooling.results "Tells a refused line from a defect with"
        repo.tooling.files -> repo.tooling.results "Tells a file's fault from a defect with"
        repo.tooling.elementscmd -> repo.kinds "Finds the kind that reads the data, and makes the document, with"
        repo.tooling.elementscmd -> repo.elements "Validates the document it made with"
        repo.tooling.previewcmd -> repo.elements "Validates the document with"
        repo.tooling.previewcmd -> repo.preview "Draws the page with"
        repo.tooling.results -> repo.preview "Writes each line through the plain text of"
        repo.preview -> repo.elements "Reads the elements of a document with"
        repo.kinds -> repo.elements "Takes the check of a problem's place and the refusals' words from"
        repo.tooling.build -> repo.tooling.builtfile "Makes"
        repo.tooling.builtfile -> repo.tooling.runner "Runs a line with its own copy of"
    }

    views {
        systemContext repo "Context" ".dashboards and the person who runs a command of it." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The Tooling and the three systems its commands run." {
            include *
            autoLayout lr
        }
        component repo.tooling "Components" "The Tooling as built: the program, its two commands, the build and the file it makes." {
            include *
            autoLayout tb
        }
        dynamic repo.tooling "ElementsRun" "A document written by the elements command, as built." {
            person -> repo.tooling.program "elements <data> --out <document>"
            repo.tooling.program -> repo.tooling.runner "run(the line)"
            repo.tooling.runner -> repo.tooling.elementscmd "the command, given the rest"
            repo.tooling.elementscmd -> repo.tooling.files "readJsonFile(data)"
            repo.tooling.elementscmd -> repo.kinds "boardKindOfDocument(boardKinds, value), then the kind's makeTree"
            repo.tooling.elementscmd -> repo.elements "validate(document)"
            repo.tooling.elementscmd -> repo.tooling.files "replaceFile(document, text, DOCUMENT_START)"
            repo.tooling.program -> person "wrote <document>, exit code 0"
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
