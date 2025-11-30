
export type GemColor = "b" | "p" | "r" | "y" | "o" | "g";

export interface Gem {
    type: GemColor;
    name: string;
    desc: string;
    color: string;
}

export const gems: Gem[] = [
    { type: "b", color: "#00BDE5", name: "斐波那契的恩赐", desc: "|额外抽取|卡牌当|放置时" },
    { type: "p", color: "#846AC1", name: "忏悔", desc: "|回收|随机卡牌当|踩到时" },
    { type: "r", color: "#E93988", name: "教皇的祝福", desc: "|治疗|一点当|放置时" },
    { type: "y", color: "#F3DC00", name: "赦罪", desc: "|获得的分数|踩到时是|十倍" },
    { type: "o", color: "#F89F00", name: "王朝", desc: "|双倍|移动分数当|踩到时" },
    { type: "g", color: "#B4D000", name: "可汗的遗产", desc: "用|空牌|填满邻居" }
];
