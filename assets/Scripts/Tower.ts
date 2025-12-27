import { _decorator, Component, Node, Prefab, instantiate, Vec3 } from 'cc';
import { Bullet } from './Bullet';
const { ccclass, property } = _decorator;

@ccclass('Tower')
export class Tower extends Component {
    @property(Prefab) bulletPrefab: Prefab = null;
    @property range: number = 300;
    @property fireRate: number = 1; // 秒
    
    private timer: number = 0;

    update(dt: number) {
        this.timer += dt;
        if (this.timer >= this.fireRate) {
            let target = this.findNearestEnemy();
            if (target) {
                this.shoot(target);
                this.timer = 0;
            }
        }
    }

    findNearestEnemy(): Node {
    // 安全地获取 Enemies 节点
    const parent = this.node.parent;
    if (!parent) {
        console.error("Tower's parent is null");
        return null;
    }
    
    const grandParent = parent.parent;
    if (!grandParent) {
        console.error("Tower's grandparent is null");
        return null;
    }
    
    const enemiesNode = grandParent.getChildByName("Enemies");
    if (!enemiesNode) {
        console.error("Enemies node not found");
        return null;
    }
    
    const enemies = enemiesNode.children;
    if (!enemies) {
        console.error("Enemies node has no children");
        return null;
    }
    
    let nearest: Node = null;
    let minDist = this.range;

    enemies.forEach(e => {
        let dist = Vec3.distance(this.node.worldPosition, e.worldPosition);
        if (dist < minDist) {
            minDist = dist;
            nearest = e;
        }
    });
    return nearest;
}

    shoot(target: Node) {
        let b = instantiate(this.bulletPrefab);
        b.setParent(this.node.parent); // 放在地图层
        b.setWorldPosition(this.node.worldPosition);
        b.getComponent(Bullet).init(target);
    }
}