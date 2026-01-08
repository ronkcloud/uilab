function SidePanelHeader() {
    return (
        <div className="flex items-center">
            <span>Header</span>
            <span>Logo</span>
        </div>
    )
}

function SidePanelFooter () {
    return (
        <div className="flex items-center border-t">
            <span>account</span>
            <span>Footer</span>
        </div>
    )
}

function SidePanelItem({ items }: { items: string[] }) {
    return (
        <div className="flex-1 flex-col gap-2">
            {items.map((item, index) =>
                <div key={index} className="border w-fit text-center">
                    {item}
                </div>
            )}
        </div>
    )

}

export default function SidePanel() {
    const colors = [
        "background",
        "foreground",
        "card",
        "card-foreground",
        "popover",
        "popover-foreground",
        "secondary"
    ]

    return (
        <aside className="h-screen">
            <div className="flex flex-col h-full w-48 border-r">
                <SidePanelHeader />
                <SidePanelItem items={colors} />
                <SidePanelFooter />
            </div>
        </aside>
    )
}