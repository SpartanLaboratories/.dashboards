// dashboards-js-preview — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at .dashboards feat/issue-7-js-preview 7aa0eee (2026-12-25), the Preview inside dashboards-js 0.1.0-SNAPSHOT (private, unreleased). Code is authoritative on any conflict.
workspace ".dashboards" "One repository for dashboards, apart from any one way of drawing them; the Preview is part of its JavaScript package, dashboards-js." {

    !identifiers hierarchical

    model {
        viewer = person "Person at a terminal" "Runs the preview command, and opens the page it wrote in a browser."
        repo = softwareSystem ".dashboards" "One repository for dashboards, apart from any one way of drawing them." {
            preview = container "Preview" "Draws any valid board-elements/1 document as one HTML file to look at, each element by its kind alone." "dashboards-js · src/preview/ · JavaScript" "Internal" {
                page = component "Page" "previewPage: a valid document in, the text of one HTML file out. PAGE_START: the first five lines of every page." "function and value" "Internal"
                body = component "Body" "drawBody: the five sections of a document, walked with a list of work, and what stands deeper than 64 levels, apart." "module" "Internal"
                drawers = component "Drawers" "DRAWERS and drawElement: one drawer for each of the 31 kinds, those of the bars, a Line, a Group and an Orbit in modules of their own; one line for a kind it does not know." "4 modules" "Internal"
                wires = component "Connectors" "connectorsHtml: the overlay, one group for each Arrow and each Tracer." "module" "Internal"
                script = component "Page script" "pageScript: the one script a page carries, which places the connectors and the Orbits; scriptText and scriptPolicy: its source text and the policy that lets it run." "2 modules" "Internal"
                style = component "Stylesheet" "STYLE: every tone in its light and its dark colour, and the rules that draw each kind." "2 modules" "Internal"
                numbering = component "Numbering" "numberDocument: an id and a name for each element, part, slot and step." "module" "Internal"
                text = component "Text" "textHtml, attributeText and plainText: every string made safe for a page or a terminal." "module" "Internal"
                boxes = component "Boxes" "An element's box with its marks, its facts and its words, and the seven bounds of what is drawn to measure." "2 modules" "Internal"
            }
            tooling = container "Tooling" "Runs the module's systems from the command line; its preview command writes the page." "dashboards-js · src/cli/, bin/ · JavaScript" "Public"
            elements = container "Elements" "Builds a board's elements as frozen plain values and checks a document of them against the contract." "dashboards-js · src/elements/ · JavaScript" "Public"
            contract = container "The contract" "The form of the documents, as data: board-elements/1, its rule for versions and the token document." "JSON Schema 2020-12 · data only" "Public"
        }
        viewer -> repo.tooling "Runs the preview command of"
        viewer -> repo.preview.script "Opens a page that runs"
        repo.tooling -> repo.preview.page "Draws a validated document with"
        repo.tooling -> repo.preview.text "Prints through"
        repo.tooling -> repo.elements "Validates each document with"
        repo.preview.page -> repo.elements "Reads every element of a document, in order, with"
        repo.preview.page -> repo.preview.numbering "Numbers the document with"
        repo.preview.page -> repo.preview.body "Writes the sections with"
        repo.preview.page -> repo.preview.wires "Writes the overlay with"
        repo.preview.page -> repo.preview.script "Carries, by its hash"
        repo.preview.page -> repo.preview.style "Carries"
        repo.preview.body -> repo.preview.drawers "Draws each element with"
        repo.preview.drawers -> repo.preview.boxes "Draws each box with"
        repo.preview.drawers -> repo.preview.text "Writes every string through"
        repo.preview.boxes -> repo.preview.text "Writes every string through"
        repo.preview.boxes -> repo.preview.numbering "Links elements with"
        repo.preview.wires -> repo.preview.numbering "Names both ends with"
        repo.preview.numbering -> repo.elements "Reads the forms of the kinds from"
        repo.preview.boxes -> repo.elements "Reads the named values and the forms from"
        repo.preview.style -> repo.contract "Holds a copy of the 43 tones' colours; a gating test holds it equal"
    }

    views {
        systemContext repo "Context" ".dashboards and the person who looks at a document." {
            include *
            autoLayout lr
        }
        container repo "Containers" "The Preview, the Tooling that runs it, the elements it reads and the contract whose colours it copies." {
            include *
            autoLayout lr
        }
        component repo.preview "Components" "The Preview as built." {
            include *
            autoLayout tb
        }
        dynamic repo.preview "DrawAndOpen" "A document drawn, then its page opened, as built." {
            repo.tooling -> repo.preview.page "previewPage(document)"
            repo.preview.page -> repo.elements "readDocument(document)"
            repo.preview.page -> repo.preview.numbering "numberDocument"
            repo.preview.page -> repo.preview.body "drawBody"
            repo.preview.body -> repo.preview.drawers "drawElement, for each"
            repo.preview.page -> repo.preview.wires "connectorsHtml"
            repo.preview.page -> repo.tooling "the page's text"
            viewer -> repo.preview.script "opens the page: the script places its lines and Orbits"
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
