export declare const styles: {
    canvasSvg: {
        position: "absolute";
        inset: number;
        overflow: "visible";
        pointerEvents: "none";
    };
    edge: {
        fill: "none";
        stroke: "var(--dsw-alias-border-l3, color-mix(in srgb, currentColor 30%, transparent))";
        strokeWidth: number;
        vectorEffect: "non-scaling-stroke";
    };
    activeEdge: {
        stroke: "var(--dsw-alias-brand-primary, currentColor)";
        strokeWidth: number;
    };
    nodeShell: {
        position: "absolute";
        boxSizing: "border-box";
    };
    replyPreview: {
        position: "absolute";
        zIndex: number;
        boxSizing: "border-box";
        padding: string;
        borderRadius: number;
        border: string;
        color: "var(--dsw-alias-label-primary, CanvasText)";
        background: string;
        boxShadow: "0 4px 16px color-mix(in srgb, currentColor 12%, transparent)";
        fontSize: number;
        lineHeight: string;
        display: "-webkit-box";
        WebkitBoxOrient: "vertical";
        overflow: "hidden";
        whiteSpace: "pre-wrap";
        overflowWrap: "anywhere";
        pointerEvents: "none";
    };
    branchActions: {
        display: "flex";
        flexWrap: "wrap";
        gap: number;
    };
    branchPanel: {
        display: "grid";
        gap: number;
        padding: string;
        fontSize: number;
        lineHeight: number;
        background: string;
        borderRadius: number;
    };
    branchQuestion: {
        display: "block";
        minWidth: number;
        overflow: "hidden";
        textOverflow: "ellipsis";
        whiteSpace: "nowrap";
    };
    dangerButton: {
        color: "var(--dsw-alias-danger, #bd3e35)";
    };
    trashList: {
        display: "grid";
        gap: number;
        maxHeight: number;
        overflowY: "auto";
        margin: number;
        padding: number;
        listStyle: "none";
    };
    trashItem: {
        display: "grid";
        gridTemplateColumns: string;
        gap: number;
        alignItems: "center";
        padding: string;
        fontSize: number;
    };
    status: {
        padding: string;
        lineHeight: number;
    };
    button: {
        minHeight: number;
        border: string;
        borderRadius: number;
        background: string;
        color: "inherit";
        padding: string;
        cursor: "pointer";
    };
    visuallyHidden: {
        position: "absolute";
        width: number;
        height: number;
        padding: number;
        margin: number;
        overflow: "hidden";
        clip: "rect(0, 0, 0, 0)";
        whiteSpace: "nowrap";
        border: number;
    };
};
export declare const mapStyles: string;
//# sourceMappingURL=styles.d.ts.map