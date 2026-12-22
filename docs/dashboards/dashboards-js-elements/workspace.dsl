// dashboards-js-elements — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at .dashboards feat/issue-6-js-elements 0752932 (2026-12-22), Elements inside dashboards-js 0.1.0-SNAPSHOT (private, unreleased). Code is authoritative on any conflict.
workspace ".dashboards" "One repository for dashboards, apart from any one way of drawing them; Elements is part of its JavaScript package, dashboards-js." {

    !identifiers hierarchical

    model {
        caller = person "JavaScript caller" "Code that builds a board's elements, or checks a parsed document of them, through the package's one entry point."
        repo = softwareSystem ".dashboards" "One repository for dashboards, apart from any one way of drawing them." {
            elements = container "Elements" "Builds a board's elements as frozen plain values and checks a document of them against the contract." "dashboards-js · src/elements/ · JavaScript" "Public" {
                // ---- public surface ----
                ctors = component "Constructors" "50 functions: 31 kinds of element, 7 marks, 7 actions, 4 placements and boardElements for the top level. Each returns a new frozen value, or throws a TypeError naming the field." "50 functions" "Public"
                validation = component "validate" "Reads any JSON value as a reader of board-elements/1 and returns its problems in document order; never throws for one." "function" "Public"
                problems = component "Problems" "ruleProblem, a break of a rule as a frozen value; for the package alone, schemaProblem and the JSON Pointer helpers." "function" "Public"
                types = component "Types" "70 JSDoc types: the document, each kind, the named values, the parts and a problem's two forms." "JSDoc types" "Public"
                // ---- internals ----
                builder = component "Builder" "build: checks an argument against its form, leaves out each default, copies and freezes." "module" "Internal"
                reading = component "Reading" "readDocument: one walk with a work list; the schema's problems, and every element with its place." "module" "Internal"
                rules = component "Rules" "The eight rules beyond the schema: two within one element, six across elements." "module" "Internal"
                order = component "Order" "inDocumentOrder: the problems in the order their places stand in the document." "module" "Internal"
                forms = component "Forms" "The package's copy of the schema: 57 forms, its names and its 6 patterns, held equal by gating tests." "3 modules, data" "Internal"
                refusals = component "Refusals" "The words of every TypeError the package throws for an argument." "module" "Internal"
            }
            kinds = container "Board kinds" "The registry a kind of board is added to, the three board kind ids, and the outcome a kind's code returns." "dashboards-js · src/kinds/ · JavaScript" "Public"
            contract = container "The contract" "The form of the documents, as data: board-elements/1, its rules beyond the schema and the documents to test against." "JSON Schema 2020-12 · data only" "Public"
            // ---- planned, not built: the systems of dashboards-js that will use Elements ----
            boards = container "Board definitions" "Each will turn one kind of board's data into its elements." "planned · dashboards-js" "Planned"
            preview = container "Preview" "Will draw any board's elements as one plain HTML file." "planned · dashboards-js" "Planned"
            tooling = container "Tooling" "Will run the module's systems from the command line." "planned · dashboards-js" "Planned"
        }
        caller -> repo.elements.ctors "Builds values with"
        caller -> repo.elements.validation "Checks a parsed document with"
        caller -> repo.elements.types "Types its values with"
        repo.elements.ctors -> repo.elements.builder "Each is one line over"
        repo.elements.builder -> repo.elements.forms "Checks and orders fields by"
        repo.elements.builder -> repo.elements.rules "Applies the two within one element"
        repo.elements.builder -> repo.elements.refusals "Words its TypeErrors with"
        repo.elements.validation -> repo.elements.reading "Reads the document with"
        repo.elements.validation -> repo.elements.rules "Applies all eight"
        repo.elements.validation -> repo.elements.problems "Places a break within one element with"
        repo.elements.validation -> repo.elements.order "Orders the problems with"
        repo.elements.reading -> repo.elements.forms "Reads fields by"
        repo.elements.reading -> repo.elements.problems "Reports with"
        repo.elements.rules -> repo.elements.forms "Reads each kind's lists and keys from"
        repo.elements.rules -> repo.elements.problems "Reports with"
        repo.elements.problems -> repo.elements.refusals "Words what it received with"
        repo.elements.forms -> repo.kinds "Takes the board kind ids from"
        repo.elements.forms -> repo.contract "Copies the schema's names, patterns and forms; gating tests hold them equal"
        repo.kinds -> repo.elements.problems "Checks a problem's place with"
        repo.kinds -> repo.elements.refusals "Words its TypeErrors with"
        repo.kinds -> repo.elements.types "Types a kind's outcome with"
        // ---- planned: every relationship below has a planned end ----
        repo.boards -> repo.elements.ctors "Will build elements with"
        repo.boards -> repo.elements.problems "Will report wrong data with"
        repo.preview -> repo.elements.types "Will draw the values of"
        repo.tooling -> repo.elements.validation "Will check what it writes with"
    }

    views {
        systemContext repo "Context" ".dashboards and the code that builds or checks a board's elements." {
            include *
            autoLayout lr
        }
        container repo "Containers" "Elements, the board kinds and the contract it copies, built; the systems that will use it, dashed." {
            include *
            autoLayout lr
        }
        component repo.elements "Components" "Elements as built; the planned systems that will use it are drawn dashed." {
            include *
            autoLayout tb
        }
        dynamic repo.elements "BuildAndCheck" "A value built, then a document checked, as built." {
            caller -> repo.elements.ctors "Card({ key, text })"
            repo.elements.ctors -> repo.elements.builder "build('Card', fields)"
            repo.elements.builder -> caller "a frozen value, or a TypeError"
            caller -> repo.elements.validation "validate(document)"
            repo.elements.validation -> repo.elements.reading "readDocument"
            repo.elements.validation -> repo.elements.rules "the eight rules"
            repo.elements.validation -> repo.elements.order "inDocumentOrder"
            repo.elements.validation -> caller "its problems, never a throw"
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
