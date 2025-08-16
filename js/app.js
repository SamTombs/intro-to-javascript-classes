class Car {
  constructor(make, model, color) {
    this.make = make;
    this.model = model;
    this.color = color;
    this.isRunning = false; // default to false
  }
  stop() {
    this.isRunning = false;
    console.log("Stopped");
  }
}

const mySubaru = new Car("Subaru", "Crosstrek", "blue");

console.log(mySubaru);

class Airplane {
  constructor(make, engines, country) {
    this.make = make;
    this.engines = engines;
    this.enginesRunning = false;
    this.country = country;
  }
  prepareForTakeoff() {
    this.enginesRunning = true;
    console.log("Prepare for take off");
  }
}

const myPlane = new Airplane("Airbus", 4, "Britain")
console.log(myPlane)

//Inheritance

class ElectricCar extends Car {
  constructor(make, model, color, batteryCharge) {
    super(make, model, color);
    this.batteryCharge = batteryCharge;
  }
  start() {
    if (this.batteryCharge > 0) {
      this.isRunning = true;
      console.log('Your electric car is running!');
    } else {
      this.isRunning = false;
      console.log('Time to recharge!');
    };
  }
};


const myVolvo = new ElectricCar('Volvo', 'EX30', 'Gray', 100); 

myVolvo.start() // "Your electric car is running!"
myVolvo.batteryCharge = 0
myVolvo.start() // "Time to recharge!"
