function deepCopy(origin, map = new WeakMap()) {
    // 1. 如果是 null / 不是对象，直接返回原值（基本类型）
    if (origin === null || typeof origin !== 'object') {
        return origin;
    }

    // 2. 处理循环引用：已经拷贝过的对象，直接返回存好的副本，避免无限递归
    if (map.has(origin)) {
        return map.get(origin);
    }

    // 3. 区分是数组还是普通对象
    const copyTarget = Array.isArray(origin) ? [] : {};

    // 把当前对象存入 map，后面再遇到就直接拿
    map.set(origin, copyTarget);

    // 4. 遍历所有属性，递归拷贝
    for (const key in origin) {
        // 只拷贝对象自身拥有的属性，不拷贝原型链上继承来的
        if (origin.hasOwnProperty(key)) {
            copyTarget[key] = deepCopy(origin[key], map);
        }
    }

    return copyTarget;
}

// 测试例子
const objA = {
    name: "小红",
    info: {
        age: 18
    },
    hobby: ["看书", "打球"]
};
// 制造循环引用
objA.self = objA;

const objB = deepCopy(objA);
objB.info.age = 99;

console.log(objA.info.age); // 18，原对象不受影响 ✔
console.log(objB.info.age); // 99
console.log(objB.self === objA); // false，循环引用也不会爆栈
