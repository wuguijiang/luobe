import { _decorator, Component, Node, Prefab, instantiate, Vec3, Label } from 'cc';
import { Enemy } from './Enemy';
const { ccclass, property } = _decorator;

@ccclass('GameManager')
export class GameManager extends Component {
    @property(Node) pathRoot: Node = null; //路径点父节点
    @property(Prefab) enemyPrefab: Prefab = null;//敌人预制体
    @property(Node) enemyLayer: Node = null;//敌人容器层
    @property(Label) moneyLabel: Label = null;//金钱显示标签

    public money: number = 200;//初始金币
    private pathPoints: Vec3[] = [];//储存路径点坐标

    start() {
        // 获取路径点
        this.pathRoot.children.forEach(c => {//children获取所有的子节点，forEach遍历所有的子节点
            this.pathPoints.push(c.worldPosition.clone());//把每一个的子节点的世界坐标放进数组中
        });
        
        // 定时刷怪
        this.schedule(() => {
            let e = instantiate(this.enemyPrefab);
            e.setParent(this.enemyLayer);
            e.getComponent(Enemy).init(this.pathPoints);//调用怪物的初始化方法
            // 监听死亡加钱
            e.on('enemy-dead', (gold: number) => {
                this.money += gold;
                this.moneyLabel.string = "💰: " + this.money;
            });
        }, 2);
    }
}