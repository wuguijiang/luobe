import { _decorator, Component, Node, Vec3 } from 'cc';
import { Enemy } from './Enemy';
const { ccclass, property } = _decorator;

@ccclass('Bullet')
export class Bullet extends Component {
    private target: Node = null;
    private speed: number = 600;

    init(targetNode: Node) {
        this.target = targetNode;
    }

    update(dt: number) {
        if (!this.target || !this.target.isValid) {
            this.node.destroy();
            return;
        }

        let dir = new Vec3();
        Vec3.subtract(dir, this.target.worldPosition, this.node.worldPosition);
        
        if (dir.length() < 20) {
            this.target.getComponent(Enemy).takeDamage(20);
            this.node.destroy();
        } else {
            dir.normalize();
            let move = new Vec3();
            Vec3.multiplyScalar(move, dir, this.speed * dt);
            this.node.setWorldPosition(this.node.worldPosition.add(move));
        }
    }
}