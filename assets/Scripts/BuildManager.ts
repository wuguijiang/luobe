//建造系统
import { _decorator, Component, EventTouch, instantiate, Prefab, Node, Vec3, input, Input, UITransform } from 'cc';
const { ccclass, property } = _decorator;
import { GameManager } from './GameManager';

@ccclass('BuildManager')
export class BuildManager extends Component {
    @property(Prefab)
    towerPrefab: Prefab = null; //炮塔预制体
    @property(Node)
    towerLayer: Node = null; //炮塔层
    @property(GameManager)
    gameManager: GameManager = null;//引用游戏管理器

    private gridSize: number = 100;//格子大小

    start() {
        //监听全局触摸结束事件
        input.on(Input.EventType.TOUCH_END, this.onCanvasClick, this);
    }
    onCanvasClick(event: EventTouch) {
        let touchPos = event.getUILocation();
        let uiTransform = this.towerLayer.getComponent(UITransform);
        let localPos = uiTransform.convertToNodeSpaceAR(new Vec3(touchPos.x, touchPos.y, 0));

        // 3. 网格对齐逻辑
        let snappedX = Math.floor(localPos.x / this.gridSize) * this.gridSize + this.gridSize / 2;
        let snappedY = Math.floor(localPos.y / this.gridSize) * this.gridSize + this.gridSize / 2;

        let finalPos = new Vec3(snappedX, snappedY, 0);
        //检擦逻辑钱够不够
        if (this.gameManager.money >= 100) { // 假设塔 100 块
            this.buildTower(finalPos);
            // this.gameManager.addMoney(-100); // 扣钱
        } else {
            console.log("金币不足！");
        }


    }
    buildTower(pos:Vec3) {
        //检擦该塔是否可种值     
    }
}