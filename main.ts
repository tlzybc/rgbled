/**
 * RGB LED 模块扩展
 */
//% weight=100 color=#FF0000 icon="🔴" block="RGB模块"
namespace rgbLed {
    // 引脚定义（可自定义）
    PIN_R = AnalogPin.P0
    PIN_G = AnalogPin.P1
    PIN_B = AnalogPin.P2

	/**
	 * 设置RGB模块引脚
	 */
	//% block="R引脚 %r|G引脚 %g|B引脚 %b"
	export function setPin(r: AnalogPin, g: AnalogPin, b: AnalogPin) {
		PIN_R = r
		PIN_G = g
		PIN_B = b
	}
    /**
     * 设置RGB颜色
     * @param r 红色亮度 (0-1023), eg: 1023
     * @param g 绿色亮度 (0-1023), eg: 0
     * @param b 蓝色亮度 (0-1023), eg: 0
     */
    //% block="设置RGB颜色 红色%r 绿色%g 蓝色%b"
    //% r.min=0 r.max=1023
    //% g.min=0 g.max=1023
    //% b.min=0 b.max=1023
    //% blockGap=8
    export function setColor(r: number, g: number, b: number) {
        pins.analogWritePin(PIN_R, r)
        pins.analogWritePin(PIN_G, g)
        pins.analogWritePin(PIN_B, b)
    }

    /**
     * 关闭RGB模块
     */
    //% block="关闭RGB模块"
    //% blockGap=8
    export function turnOff() {
        setColor(0, 0, 0)
    }

    /**
     * 显示预设颜色
     * @param color 颜色名称
     */
    //% block="RGB显示%color"
    //% color.fieldEditor="dropdown"
    //% color.fieldOptions.decompileLiterals=true
    //% color.options=colorOptions
    //% blockGap=8
    export function showPresetColor(color: string) {
        switch (color) {
            case "红色": setColor(1023, 0, 0); break
            case "绿色": setColor(0, 1023, 0); break
            case "蓝色": setColor(0, 0, 1023); break
            case "黄色": setColor(1023, 1023, 0); break
            case "紫色": setColor(1023, 0, 1023); break
            case "白色": setColor(1023, 1023, 1023); break
        }
    }

    // 下拉菜单选项（内部函数，无需调用）
    //% shim=TD_ID
    function colorOptions() {
        return ["红色", "绿色", "蓝色", "黄色", "紫色", "白色"]
    }

    /**
     * 彩虹渐变效果
     */
    //% block="RGB彩虹渐变"
    export function rainbow() {
        basic.forever(() => {
            for (let hue = 0; hue < 360; hue++) {
                const rgb = hsv2rgb(hue, 100, 100)
                setColor(rgb.r, rgb.g, rgb.b)
                basic.pause(10)
            }
        })
    }

    // HSV转RGB（内部函数）
    function hsv2rgb(h: number, s: number, v: number) {
        h = h % 360
        s = Math.clamp(0, 100, s) / 100
        v = Math.clamp(0, 100, v) / 100
        const c = v * s
        const x = c * (1 - Math.abs((h / 60) % 2 - 1))
        const m = v - c
        let r = 0, g = 0, b = 0
        if (0 <= h && h < 60) { r = c; g = x; b = 0 }
        else if (60 <= h && h < 120) { r = x; g = c; b = 0 }
        else if (120 <= h && h < 180) { r = 0; g = c; b = x }
        else if (180 <= h && h < 240) { r = 0; g = x; b = c }
        else if (240 <= h && h < 300) { r = x; g = 0; b = c }
        else if (300 <= h && h < 360) { r = c; g = 0; b = x }
        return {
            r: Math.round((r + m) * 1023),
            g: Math.round((g + m) * 1023),
            b: Math.round((b + m) * 1023)
        }
    }
}