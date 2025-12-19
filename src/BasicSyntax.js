export function romanToInteger(str) {
    let result = 0;
    let i = 0;
    let minus = 0;
    const numbers_dict = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    /*
    Напишите код, преобразующий число из римской записи в арабскую.
    На вход вы получите строку, ответом должно быть число.
     */
    while (i < str.length) {
        let current = numbers_dict[str[i]];
        let next = numbers_dict[str[i + 1]];
        if (i == 0) {
            result += current;
        } else {
            if (minus != 0) {
                result = result + (current - minus);
                minus = 0;
            } else {
                if (i == str.length - 1 || current >= next) {
                    result += current;
                    minus = 0;
                } else {
                    minus = current;
                }
            }
        }
        i++;
    }
    return result;
}
