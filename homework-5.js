console.log('Старт! Файл подключён ✅');

class Animal{
    constructor(name, age){
        if(!name || name.trim()===''){
            throw new Error('Имя не может быть пустым');
        }
        if(age<0){
            throw new Error('Возраст не может быть отрицательным');
        }
        this.name=name;
        this.age=age;
    }
    info(){
        return `🐾 ${this.name}, ${this.age} г.`;
    }
    voice(){
        return '...';
    }
    speak(){
        return `${this.name}: ${this.voice()}`;
    }
}

class Cat extends Animal{
    voice(){
        return 'Мяу';
    }
}

class Dog extends Animal{
    constructor(name,age,breed){
        super(name,age);
        this.breed=breed;
    }
    voice(){
        return `Гав`;
    }
    info(){
        return `${super.info()}, ${this.breed}`;
    }
}

class Parrot extends Animal{
    constructor(name,age,word){
        super(name,age);
        this.word=word;
    }
    voice(){
        return `${this.word}! ${this.word}!`;
    }
}

class ZooError extends Error{
    constructor(message, name='ZooError'){
        super(message);
        this.name=name;
    }
}

class Zoo{
    #animals=[];
    add(animal){
        if(!(animal instanceof Animal)){
            throw new ZooError('Это не животное');
        }
        if(this.#animals.some(a=>a.name===animal.name)) {
            throw new ZooError(`${animal.name} уже есть`);
        }
        this.#animals.push(animal);
        return `✅ ${animal.name} в зоопарке`;
    }
    get size(){
        return this.#animals.length;
    }
    oldest(){
        return this.#animals.reduce((max, a)=>(a.age>max.age ? a : max));
    }
}


// ✅ Проверка базового (шаги 1–3): уберите // и запустите
const cat = new Cat('Барсик', 3);
const dog = new Dog('Рекс', 5, 'овчарка');
console.log(cat.info(), '|', dog.info());
console.log(cat.speak());
console.log(dog.speak());
console.log(dog instanceof Animal);

// ✅ Проверка среднего (шаги 4–6)
const kesha = new Parrot('Кеша', 2, 'Привет');
const zoo = [cat, dog, kesha];
for (const a of zoo) console.log(a.speak());
try {
  new Cat('', 1);
} catch (e) {
  console.log('❌', e.message);
} finally {
  console.log('Проверка завершена');
}

// ✅ Проверка продвинутого (шаги 7–8)
const park = new Zoo();
console.log(park.add(cat));
console.log(park.add(dog));
for (const x of [cat, { name: 'Робот' }]) {
  try {
    console.log(park.add(x));
  } catch (e) {
    console.log(`⚠️ ${e.name}: ${e.message}`);
  }
}
console.log('Животных:', park.size, '| старший:', park.oldest().name);
console.log(Object.getPrototypeOf(Cat.prototype) === Animal.prototype);