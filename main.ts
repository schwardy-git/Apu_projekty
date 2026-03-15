basic.forever(function () {
    if (input.soundLevel() < 100) {
        cuteBot.moveTime(cuteBot.Direction.forward, 100, 3)
        cuteBot.colorLight(cuteBot.RGBLights.RGB_L, 0xff0000)
    } else if (input.soundLevel() > 200) {
        cuteBot.moveTime(cuteBot.Direction.backward, 100, 3)
        cuteBot.colorLight(cuteBot.RGBLights.RGB_R, 0xff0000)
    } else {
    	
    }
})
