basic.forever(function () {
	
})
radio.setTransmitPower(1)
radio.setGroup(212)
radio.setTransmitPower(1)
radio.setGroup(212)
basic.showLeds(`
    . # . . .
    # # # . .
    # # # . .
    . # # . .
    . . # . .
    input.onButtonPressed(Button.A, function () {
    radio.sendNumber(1)
