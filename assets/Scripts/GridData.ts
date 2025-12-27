// GridData.ts - 格子数据类
import { _decorator, CCBoolean, CCFloat, CCInteger, Vec3 } from 'cc';

export enum GridType {
    EMPTY = 0,      // 空地
    PATH = 1,       // 路径（不能放塔）
    OBSTACLE = 2,   // 障碍物
    TOWER = 3,      // 炮塔
    SPECIAL = 4     // 特殊位置（如出生点、终点）
}

export class GridData {
    public row: number = 0;           // 行
    public col: number = 0;           // 列
    public type: GridType = GridType.EMPTY; // 格子类型
    public hasTower: boolean = false; // 是否有炮塔
    public towerId: string = "";      // 炮塔ID
    public walkable: boolean = true;  // 是否可以行走（敌人路径）
    public buildable: boolean = true; // 是否可以建造
    public worldPos: Vec3 = new Vec3(); // 世界坐标
    public size: number = 1;          // 格子大小

    constructor(row: number, col: number) {
        this.row = row;
        this.col = col;
    }

    // 检查是否可以建造炮塔
    public canBuild(): boolean {
        //首先可建造，其次没有炮塔，最后不是路径类型
        return this.buildable && !this.hasTower && this.type !== GridType.PATH;
    }

    // 设置炮塔，根据炮塔的ID
    public setTower(towerId: string): void {
        this.hasTower = true;
        this.towerId = towerId;
        this.type = GridType.TOWER;
        this.buildable = false;
        this.walkable = false;
    }

    // 移除炮塔
    public removeTower(): void {
        this.hasTower = false;
        this.towerId = "";
        this.type = GridType.EMPTY;
        this.buildable = true;
        this.walkable = true;
    }
}