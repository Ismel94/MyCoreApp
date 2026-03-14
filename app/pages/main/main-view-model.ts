import { Observable } from '@nativescript/core'

export class HelloWorldModel extends Observable {
  private _counter: number
  private _message: string
  /*nstoasts = require("nativescript-toasts");
  options = {
	  text: "Hello World",
    duration : this.nstoasts.DURATION.SHORT,
    position : this.nstoasts.POSITION.TOP //optional
}*/
  constructor() {
    super()

    // Initialize default values.
    this._counter = 42
    console.log('ZZZZZ CONSTRUCTOR LOADED ZZZZZ')
    this.updateMessage()
  }

  get message(): string {
    return this._message
  }

  set message(value: string) {
    if (this._message !== value) {
      this._message = value
      this.notifyPropertyChange('message', value)
    }
  }

  onTap() {
    this._counter--
    console.log('Hola por aqui ', this._counter);
    this.updateMessage()
  }
  numero(){
    console.log('Hello oye');
    //this.nstoasts.show(this.options);

  }

  private updateMessage() {
    if (this._counter <= 0) {
      this.message = 'Hoorraaay! You unlocked the NativeScript clicker achievement!'
    } else {
      this.message = `${this._counter} taps left`
    }
  }
}
