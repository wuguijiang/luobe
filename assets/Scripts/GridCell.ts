// GridCell.ts - 格子显示组件
import { _decorator, Component, Node, Sprite, SpriteFrame } from 'cc';
import { GridData, GridType } from './GridData';
const { ccclass, property } = _decorator;

@ccclass('GridCell')
export class GridCell extends Component {
    @property(Sprite) sprite: Sprite = null;//引用当前格子的精灵组件
    @property(SpriteFrame) emptyFrame: SpriteFrame = null;//空闲格子图片
    @property(SpriteFrame) pathFrame: SpriteFrame = null;//路径的图片
    @property(SpriteFrame) obstacleFrame: SpriteFrame = null;//障碍的图片
    @property(SpriteFrame) towerFrame: SpriteFrame = null;//塔的图片
    @property(SpriteFrame) hoverFrame: SpriteFrame = null;//鼠标悬停的图片
    @property(SpriteFrame) invalidFrame: SpriteFrame = null;//点击无效区域的图片

    


}


