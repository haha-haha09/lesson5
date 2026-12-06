var name = 'window'
function Person(name) {
    this.name = name
    // foo1：普通函数，this 由调用方式决定
    this.foo1 = function () {
        console.log(this.name)
    }
    // foo2：箭头函数，没有自己的 this，捕获构造函数 new 时的 this
    this.foo2 = () => console.log(this.name)
    // foo3：普通函数，返回一个新的普通函数
    this.foo3 = function () {
        return function () {
            console.log(this.name)
        }
    }
    // foo4：普通函数，返回一个箭头函数，箭头函数捕获 foo4 执行时的 this
    this.foo4 = function () {
        return () => {
            console.log(this.name)
        }
    }
}

var person1 = new Person('person1') // new，构造内 this 指向新建实例 person1
var person2 = new Person('person2') // new，构造内 this 指向新建实例 person2

// 1. person1.foo1()：对象方法调用，this -> person1
person1.foo1()                     // 输出 person1

// 2. call(person2) 强制把 foo1 的 this 改成 person2
person1.foo1.call(person2)         // 输出 person2

// 3. foo2 是箭头函数，定义时捕获的是 person1，不受调用方式影响
person1.foo2()                     // 输出 person1

// 4. call 无法修改箭头函数的 this，依然是捕获到的 person1
person1.foo2.call(person2)         // 输出 person1

// 5. person1.foo3() 拿到返回的普通函数，后面 () 直接独立调用，this -> window
person1.foo3()()                   // 输出 window

// 6. foo3 的 this 被改成 person2，但是返回的普通函数还是裸调用，this -> window
person1.foo3.call(person2)()       // 输出 window

// 7. 拿到返回的普通函数，再 call(person2)，强制绑定 this
person1.foo3().call(person2)       // 输出 person2

// 8. foo4 在 person1 上执行，返回箭头函数捕获 person1，执行箭头函数
person1.foo4()()                   // 输出 person1

// 9. foo4 通过 call 把自身 this 改成 person2，返回的箭头函数捕获 person2
person1.foo4.call(person2)()       // 输出 person2

// 10. foo4 在 person1 上执行，箭头函数捕获 person1；call 对箭头函数无效
person1.foo4().call(person2)       // 输出 person1
