enum RotatingType {
    //% block="smooth"
    Smooth,
    //% block="normal"
    Normal,
    //% block="fast"
    Fast
}

//% block="rotating sprites util" 
//% groups=['rotate']
namespace rotatingSpritesUtil {
     const degree = 90
     let images: Image[]

    function setImagesForRotation(): Image[] {
        if (!images) {
            images = [img`.`];  // Placeholder for your image array
        }
        return images;
    }

    export class SpriteRotation {
        _sprite: Sprite 
        _image: Image 
        _distance: number 
        _angle: number
 
        get sprite (): Sprite {
            return this._sprite
        }
        
        set sprite(sprite: Sprite) {
            this._sprite = sprite
        }

        get image (): Image {
            return this._image
        }

        get angle (): number {
            return this._angle
        }

        set angle (angle: number) {
            this._angle = angle
        }

        get distance (): number {
            return this._distance
        }

        set distance (dis: number) {
            this._distance = dis
        }


        constructor (image: Image) {
            this.distance = 0
            this.angle = 0
            this.sprite = sprites.create(image, SpriteKind.Player)
        }

        rotating (sprite: Sprite, angle: number) {
            this.sprite.x = this.distance * Math.cos(angle);
            this.sprite.y = this.distance * Math.sin(angle);
        }

        setAngle (angle: number) {
            this.angle = angle
        }       

        toString () {
            console.log(`angle ${this.angle} ${this.distance}`)
        }
    }

    function state(): SpriteRotation {
       let spriteRotation = new SpriteRotation(img`.`)
       return spriteRotation;
    }

     /**
      *  Rotates a sprite
      */
      //% blockId="rotating_sprite"
      //% block="rotating sprite $sprite $angle"
      //% sprite.shadow=variables_get(mySprite)
      //% angle.max=180
      //% angle.min=1
    export function rotatingSprite(sprite: Sprite, angle: number) {
       sprite = state().sprite 
       state().angle = angle  
    }

    // Function to get the speed for the rotation type
     function speedForRotate(type: RotatingType): number {
        switch (type) {
            case RotatingType.Smooth:
                return 0.5;  // Slow speed
            case RotatingType.Normal:
                return 1;    // Normal speed
            case RotatingType.Fast:
                return 2;    // Fast speed
            default:
                return 1;    // Default is Normal speed
        }
    }

    // Main function to rotate a sprite based on speed
    /**
     * speed for making a sprite rotate
     */
    //% blockId="speed_for_rotation" block="speed for rotation $sprite"
    //% sprite.shadow=variables_get(mySprite)
    export function speedForRotation(sprite: Sprite) {
        const angle = 90;  // Or calculate this dynamically based on time, input, etc.

        // Choose rotation speed based on type
        let speed = 0;

        if (speedForRotate(RotatingType.Smooth)) {
            speed = speedForRotate(RotatingType.Smooth);
        } else if (speedForRotate(RotatingType.Normal)) {
            speed = speedForRotate(RotatingType.Normal);
        } else {
            speed = speedForRotate(RotatingType.Fast);
        }

        // Apply rotation speed to the sprite (e.g., multiply by speed factor)
        rotatingSprite(sprite, angle * speed);  // Adjust angle or apply rotation speed
    }

}
