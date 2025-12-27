//Enemys.ts脚本 怪物的大脑
import { _decorator, Component, Vec3, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Enemy')
export class Enemy extends Component {
    //属性定义
    @property
    public speed: number = 150;//移动速度
    @property
    public hp: number = 100;//生命值

    public points: Vec3[] = [];//存储路径点的陈列
    private taegetIdx: number = 0; //目标点索引
    //GameManager调用生成怪物时候调用
    init(pathPoints: Vec3[]) {
        this.points = pathPoints;
        this.node.setWorldPosition(this.points[0]);
        this.taegetIdx = 1;
    }
    update(dt: number) {
        //首先要检查是否走到了最后一个点
        if (this.taegetIdx >= this.points.length) {
            return;
        }
        let targetPos = this.points[this.taegetIdx]; //获取当前目标点的坐标
        let currentPos = this.node.worldPosition;//获取怪物当前的坐标

        let dir = new Vec3();
        Vec3.subtract(dir, targetPos, currentPos);
        if (dir.length() < 5) {
            this.taegetIdx++;
        } else {
            dir.normalize();
            let move = new Vec3();
            // 移动距离 = 方向 * 速度 * 时间(dt)
            Vec3.multiplyScalar(move, dir, this.speed * dt);
            // 更新位置：现在的坐标 + 这一帧该走的距离
            this.node.setWorldPosition(currentPos.add(move));
        }

    }
    //当子弹打中怪物时，子弹会调用这个函数。
    takeDamage(damage: number) {
        this.hp -= damage;
        if (this.hp <= 0) {
            // 发送一个名为 'enemy-dead' 的自定义消息，并带上奖励金额 10
            this.node.emit('enemy-dead', 10);
            this.node.destroy();
        }
    }

}