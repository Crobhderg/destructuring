import getSpecial from '../src/getSpecial.js';

describe('Функция getSpecial с деструктуризацией', () => {
  const character = {
    name: 'Лучник',
    type: 'Bowman',
    health: 50,
    level: 3,
    attack: 40,
    defence: 10,
    special: [
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://...',
        description: 'Двойной выстрел наносит двойной урон',
      },
      {
        id: 9,
        name: 'Нокаутирующий удар',
        icon: 'http://...',
        // description отсутствует специально
      },
    ],
  };

  test('возвращает массив с нужными полями и дефолтным описанием', () => {
    const result = getSpecial(character);

    expect(result).toEqual([
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://...',
        description: 'Двойной выстрел наносит двойной урон',
      },
      {
        id: 9,
        name: 'Нокаутирующий удар',
        icon: 'http://...',
        description: 'Описание недоступно',
      },
    ]);
  });

  test('работает с пустым массивом special', () => {
    const emptySpecial = { special: [] };
    expect(getSpecial(emptySpecial)).toEqual([]);
  });

  test('работает, если special вообще отсутствует в объекте', () => {
    const noSpecial = { name: 'Маг' };
    expect(getSpecial(noSpecial)).toEqual([]);
  });

  test('работает, если в функцию ничего не передали', () => {
    expect(getSpecial()).toEqual([]);
  });
});