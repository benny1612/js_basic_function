// function build_factory() {
//     let counter = 0
//     function factory(spell) {
//         function inner() {
//             counter++
//             return `${spell} level ${counter}`
//         }
//         return inner
//     }
//     return factory;
// }
// const spell_factory = build_factory();

// const spell1 = (spell_factory("a"))

// const spell2 = (spell_factory("b"))
// const spell3=(spell_factory("c"))
// console.log(spell1())
// console.log(spell2())
// console.log(spell2())





function factory() {
        let counter = 0
        function inner(spell) {
            counter++

            return `${spell} level ${counter}`
        }
        return inner
    }

const spell_factory = factory();

const spell1 = (spell_factory("a"))
const spell2 = (spell_factory("b"))
const spell3=(spell_factory("c"))
console.log(spell1)
console.log(spell1)
console.log(spell2)