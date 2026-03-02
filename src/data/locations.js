export const locations = [
  {
    id: 'valley',
    name: 'Долина Переменных',
    description: 'Начало пути. Здесь ты познакомишься с основами хранения данных.',
    icon: '🌄',
    xpReward: 500,
    missions: [
      {
        id: 1,
        title: 'Именованные хранилища',
        description: 'Переменные — это именованные ячейки памяти. Научись создавать и использовать их.',
        xpReward: 50,
        type: 'explanation',
        content: {
          explanation: `# Переменные в Python — полное руководство

## Что такое переменная?
Переменная — это именованная ссылка на объект в памяти компьютера. В Python не нужно объявлять тип переменной заранее — Python сам определяет тип по присвоенному значению.

\n\n## Основы создания переменных

\`\`\`python
# Простое присваивание
name = "Алиса"      # Строка (str)
age = 25            # Целое число (int)
height = 1.75       # Число с плавающей точкой (float)
is_student = True   # Логическое значение (bool)
\`\`\`

\n\n## Как это работает в памяти?

Когда Python выполняет \`name = "Алиса"\`:
1. Создается объект-строка "Алиса" в памяти (в куче)
2. Создается имя \`name\` в таблице имен
3. Имя \`name\` связывается с адресом объекта

\n\n## Важное: присваивание копирует ссылку, а не объект

\`\`\`python
a = [1, 2, 3]  # Создаем список
b = a            # b теперь ссылается на ТОТ ЖЕ объект!

print(a is b)    # True — это один и тот же объект

b.append(4)     # Изменяем b
print(a)         # [1, 2, 3, 4] — a тоже изменился!
\`\`\`

\n\n## Практика: поэкспериментируй с кодом ниже

\`\`\`python
# Пример 1: Простые переменные
x = 5
y = x
x = 10
print(f"x = {x}, y = {y}")

# Пример 2: Список — ссылка
list1 = [1, 2, 3]
list2 = list1
list2[0] = 99
print(f"list1 = {list1}")
print(f"list2 = {list2}")

# Пример 3: Переприсваивание не влияет на другие переменные
original = "привет"
copy = original
original = "пока"
print(f"original = {original}")
print(f"copy = {copy}")
\`\`\`

\n\n## Ключевые выводы
• Переменная — это ссылка на объект, а не сам объект
• При \`b = a\` обе переменные указывают на один объект
• Изменение объекта через одну переменную влияет на все другие ссылки
• Переприсваивание переменной создает новую связь, не изменяя старые`,
          codeLines: [
            'x = 5',
            'y = x',
            'x = 10',
            'print(x)  # 10',
            'print(y)  # 5'
          ]
        }
      },
      {
        id: 2,
        title: 'Типы данных',
        description: 'Изучи основные типы данных и их поведение в памяти.',
        xpReward: 60,
        type: 'interactive',
        content: {
          explanation: `# Типы данных в Python — полное руководство

## В Python всё является объектом
Каждая переменная в Python — это ссылка на объект определенного типа. Объекты хранятся в куче (heap), а переменные — это просто ссылки на них.

\n\n## Основные типы данных

### 1. Числа (int, float, complex)
\`\`\`python
integer = 42           # int — целое число
floating = 3.14       # float — дробное число
complex_num = 3 + 4j  # complex — комплексное число

print(type(integer))   # <class 'int'>
print(type(floating))  # <class 'float'>
\`\`\`

### 2. Строки (str)
\`\`\`python
name = "Привет, мир!"
message = 'Python'
multiline = """Многострочный
текст"""

# Индексация
print(name[0])   # П
print(name[-1])  # !
\`\`\`

### 3. Списки (list) — МУТИРУЕМЫЕ
\`\`\`python
my_list = [1, 2, 3, "привет", True]
my_list.append(4)      # Добавить элемент
my_list[0] = 99        # Изменить элемент
print(my_list)         # [99, 2, 3, 'привет', True]
\`\`\`

### 4. Кортежи (tuple) — НЕМУТИРУЕМЫЕ
\`\`\`python
my_tuple = (1, 2, 3)
# my_tuple[0] = 99  # Ошибка! Кортеж неизменяем
\`\`\`

### 5. Словари (dict)
\`\`\`python
person = {"name": "Алиса", "age": 25}
person["city"] = "Москва"  # Добавить ключ
print(person["name"])       # Алиса
\`\`\`

### 6. Множества (set)
\`\`\`python
fruits = {"яблоко", "банан", "вишня"}
fruits.add("апельсин")
print("яблоко" in fruits)  # True
\`\`\`

\n\n## Мутабельность vs Неизменяемость

| Тип | Мутабельный? | Пример |
|-----|--------------|--------|
| int, float, str, tuple | Нет | Создается новый объект при изменении |
| list, dict, set | Да | Изменяется существующий объект |

\n\n## Практика: проверь поведение типов

\`\`\`python
# Создай список и измени его
my_list = [1, 2, 3]
my_list.append(4)
print(my_list)

# Попробуй изменить строку
my_string = "Hello"
# my_string[0] = "h"  # Ошибка! Строки неизменяемы
# Вместо этого создаем новую строку
my_string = "hello"
print(my_string)
\`\`\`

\n\n## Функция type()
\`\`\`python
x = 42
print(type(x))  # <class 'int'>

y = [1, 2, 3]
print(type(y))  # <class 'list'>
\`\`\`

\n\n## Ключевые выводы
• В Python всё — объект
• Мутабельные объекты можно изменять на месте
• Неизменяемые объекты создают новый объект при изменении
• Используй \`type()\` для проверки типа переменной`,
          initialCode: '# Практика с типами данных:\n\n# 1. Создай целое число и выведи его тип\nnum = 42\nprint(type(num))\n\n# 2. Создай список и добавь элемент\nmy_list = [1, 2, 3]\nmy_list.append(4)\nprint(my_list)\n\n# 3. Создай словарь и получи значение по ключу\ndata = {"name": "Python", "version": 3.11}\nprint(data["name"])\n\n# 4. Попробуй изменить строку (создай новую)\ntext = "Hello"\ntext = text.lower()\nprint(text)',
          validationType: 'output_contains'
        }
      },
      {
        id: 3,
        title: 'Ссылки и копирование',
        description: 'Пойми разницу между поверхностным и глубоким копированием.',
        xpReward: 70,
        type: 'practice',
        content: {
          explanation: `# Ссылки и копирование в Python

## Понимание ссылок

В Python переменные хранят не сами объекты, а ссылки на них. Это важно понимать для правильной работы с данными.

\n\n## Проблема: присваивание не создает копию

\`\`\`python
original_list = [[1, 2], [3, 4]]
second_list = original_list  # Это НЕ копия!

second_list[0][0] = 99
print(original_list)  # [[99, 2], [3, 4]] — ОРИГИНАЛ ИЗМЕНЁН!
print(second_list)     # [[99, 2], [3, 4]]
print(original_list is second_list)  # True — один объект
\`\`\`

\n\n## Решение 1: Поверхностное копирование (shallow copy)

\`\`\`python
import copy

original = [[1, 2], [3, 4]]
shallow = copy.copy(original)  # или original[:]

shallow[0][0] = 99
print(original)  # [[99, 2], [3, 4]] — Изменён!
# Проблема: вложенные списки всё ещё по ссылке
\`\`\`

\n\n## Решение 2: Глубокое копирование (deep copy)

\`\`\`python
import copy

original = [[1, 2], [3, 4]]
deep = copy.deepcopy(original)

deep[0][0] = 99
print(original)  # [[1, 2], [3, 4]] — НЕ изменён!
print(deep)       # [[99, 2], [3, 4]]
\`\`\`

\n\n## Решение 3: Создание нового списка

\`\`\`python
original = [[1, 2], [3, 4]]
# Способ а: через list()
new_list = list(original)
# Способ б: через копирование с list comprehension
new_list = [item[:] for item in original]
# Способ в: через deepcopy для сложных структур
import copy
new_list = copy.deepcopy(original)
\`\`\`

\n\n## Когда что использовать?

| Метод | Когда использовать |
|-------|-------------------|
| Присваивание (=) | Когда нужен тот же объект |
| .copy() или [:] | Простой список без вложенных объектов |
| copy.deepcopy() | Сложные вложенные структуры |

\n\n## Практика: исправь код

\`\`\`python
original_list = [[1, 2], [3, 4]]
second_list = original_list  # Здесь проблема!
second_list[0][0] = 99
print(original_list)  # Должен быть [[1, 2], [3, 4]]
\`\`\`

\n\n## Подсказка
Используй \`copy.deepcopy()\` для создания полной независимой копии!`,
          task: 'Исправь код так, чтобы изменение second_list не влияло на original_list',
          initialCode: 'import copy\n\noriginal_list = [[1, 2], [3, 4]]\nsecond_list = original_list  # Here is the problem!\nsecond_list[0][0] = 99\nprint(original_list)  # Should be [[1, 2], [3, 4]]',
          solution: `import copy
original_list = [[1, 2], [3, 4]]
second_list = copy.deepcopy(original_list)
second_list[0][0] = 99
print(original_list)`,
          validationType: 'exact_output',
          expectedOutput: '[[1, 2], [3, 4]]'
        }
      },
      {
        id: 4,
        title: 'Босс: Сборщик мусора',
        description: 'Сразись с пониманием управления памятью!',
        xpReward: 100,
        type: 'boss',
        content: {
          challenges: [
            {
              question: 'Что произойдет с объектом, на который больше нет ссылок?',
              code: 'x = [1, 2, 3]\nx = None',
              options: [
                'Остается в памяти навсегда',
                'Удаляется сборщиком мусора',
                'Вызывается исключение',
                'Преобразуется в None'
              ],
              correct: 1
            },
            {
              question: 'Сколько объектов будет удалено?',
              code: 'a = [1, 2]\nb = a\ndel a',
              options: ['0', '1', '2', 'Ошибка'],
              correct: 0
            },
            {
              question: 'Что такое цикл ссылок?',
              code: 'a = []\nb = [a]\na.append(b)',
              options: [
                'Ошибка в коде',
                'Ситуация, когда объекты ссылаются друг на друга',
                'Бесконечный цикл',
                'Повторное использование переменных'
              ],
              correct: 1
            }
          ]
        }
      },
      {
        id: 5,
        title: 'Практика: Калькулятор ссылок',
        description: 'Создай программу для отслеживания ссылок на объекты',
        xpReward: 80,
        type: 'build',
        content: {
          task: 'Напиши функцию, которая принимает список объектов и возвращает количество уникальных объектов (по id)',
          initialCode: 'def count_unique_objects(objects):\n    # Твой код\n    pass\n\n# Тест:\n# a = [1, 2]\n# b = a\n# c = [1, 2]\n# print(count_unique_objects([a, b, c]))  # Должно быть 2',
          validationType: 'function_test',
          testCases: [
            { input: '[[1,2], [1,2], [3,4]]', expected: 2 },
            { input: '[1, 1, 2, 2, 3]', expected: 3 }
          ]
        }
      }
    ]
  },
  {
    id: 'forest',
    name: 'Лес Условий',
    description: 'Ветвления и логические операции ждут тебя.',
    icon: '🌳',
    xpReward: 600,
    missions: [
      {
        id: 1,
        title: 'Ветвление реальности',
        description: 'Изучи условные операторы и булеву логику.',
        xpReward: 55,
        type: 'explanation',
        content: {
          explanation: 'Условные операторы позволяют программе принимать решения. В Python используются if, elif и else.\n\n```python\nage = 18\nif age >= 18:\n    print("Доступ разрешен")\nelse:\n    print("Доступ запрещен")\n```\n\nВ памяти создается новая область видимости для каждого блока. Переменные, определенные внутри блока, видны только в нем.',
          codeLines: [
            'temperature = 25',
            'if temperature > 30:',
            '    print("Жарко")',
            'elif temperature > 15:',
            '    print("Тепло")',
            'else:',
            '    print("Холодно")'
          ]
        }
      },
      {
        id: 2,
        title: 'Логические операторы',
        description: 'Комбинируй условия с and, or, not.',
        xpReward: 65,
        type: 'interactive',
        content: {
          explanation: 'Логические операторы работают по законам булевой алгебры:\n- and: True только когда оба True\n- or: True когда хотя бы один True\n- not: инвертирует значение',
          initialCode: 'x = 5\ny = 10\nz = 15\n\n# Составное условие\nif x < y and y < z:\n    print("x < y < z")\n\n# Проверка вхождения\nif x in [1, 2, 3, 4, 5]:\n    print("x в списке")',
          validationType: 'output_contains'
        }
      },
      {
        id: 3,
        title: 'Тернарный оператор',
        description: 'Компактные условные выражения.',
        xpReward: 60,
        type: 'practice',
        content: {
          task: 'Перепиши условие с использованием тернарного оператора',
          initialCode: 'age = 20\nstatus = ""\nif age >= 18:\n    status = "взрослый"\nelse:\n    status = "ребенок"\nprint(status)',
          solution: 'age = 20\nstatus = "взрослый" if age >= 18 else "ребенок"\nprint(status)',
          validationType: 'exact_output',
          expectedOutput: 'взрослый'
        }
      },
      {
        id: 4,
        title: 'Босс: Лабиринт решений',
        description: 'Пройди лабиринт, используя только условные операторы!',
        xpReward: 120,
        type: 'boss',
        content: {
          challenges: [
            {
              question: 'Что выведет код?',
              code: 'x = 5\nif x > 3 and x < 10:\n    print("A")\nelif x > 0:\n    print("B")\nelse:\n    print("C")',
              options: ['A', 'B', 'C', 'Ничего'],
              correct: 0
            },
            {
              question: 'Какое условие проверяет, что число четное и положительное?',
              code: '',
              options: [
                'x % 2 == 0 or x > 0',
                'x % 2 == 0 and x > 0',
                'x / 2 == 0 and x > 0',
                'x % 2 == 0, x > 0'
              ],
              correct: 1
            },
            {
              question: 'Что вернет выражение: not (True and False) or True',
              code: '',
              options: ['True', 'False', 'None', 'Ошибка'],
              correct: 0
            }
          ]
        }
      }
    ]
  },
  {
    id: 'tower',
    name: 'Башня Циклов',
    description: 'Овладей силой повторения.',
    icon: '🏰',
    xpReward: 700,
    missions: [
      {
        id: 1,
        title: 'Цикл while',
        description: 'Повторяй, пока условие истинно.',
        xpReward: 60,
        type: 'explanation',
        content: {
          explanation: 'Цикл while выполняет блок кода, пока условие истинно. Важно не создать бесконечный цикл!\n\n```python\ncounter = 0\nwhile counter < 5:\n    print(f"Итерация {counter}")\n    counter += 1\n```\n\nКаждая итерация создает новый фрейм в стеке вызовов. Переменная counter хранится в куче и обновляется.',
          codeLines: [
            'total = 0',
            'i = 1',
            'while i <= 10:',
            '    total += i',
            '    i += 1',
            'print(f"Сумма: {total}")'
          ]
        }
      },
      {
        id: 2,
        title: 'Цикл for',
        description: 'Итерация по последовательностям.',
        xpReward: 65,
        type: 'interactive',
        content: {
          explanation: 'Цикл for идеален для перебора элементов последовательности. В Python он работает как for-each.\n\n```python\nfor i in range(5):\n    print(i)  # 0, 1, 2, 3, 4\n\nfruits = ["яблоко", "банан", "вишня"]\nfor fruit in fruits:\n    print(fruit)\n```',
          initialCode: '# Найди сумму квадратов чисел от 1 до 5\nsum_of_squares = 0\nfor i in range(1, 6):\n    sum_of_squares += i ** 2\nprint(sum_of_squares)',
          validationType: 'output_contains'
        }
      },
      {
        id: 3,
        title: 'break и continue',
        description: 'Управление потоком цикла.',
        xpReward: 70,
        type: 'practice',
        content: {
          task: 'Используй break, чтобы остановить цикл при нахождении первого четного числа',
          initialCode: 'numbers = [3, 7, 2, 8, 5, 4]\nfor num in numbers:\n    # Твой код\n    print(num)  # Должно вывести только 3, 7, 2',
          solution: 'numbers = [3, 7, 2, 8, 5, 4]\nfor num in numbers:\n    if num % 2 == 0:\n        print(num)\n        break\n    print(num)',
          validationType: 'output_contains',
          expectedOutput: '3\n7\n2'
        }
      },
      {
        id: 4,
        title: 'Босс: Бесконечный лабиринт',
        description: 'Используй циклы, чтобы выбраться!',
        xpReward: 130,
        type: 'boss',
        content: {
          challenges: [
            {
              question: 'Сколько раз выполнится цикл?',
              code: 'i = 0\nwhile i < 10:\n    if i == 5:\n        continue\n    i += 1',
              options: ['10', '9', 'Бесконечно', '5'],
              correct: 2
            },
            {
              question: 'Что выведет код?',
              code: 'for i in range(3):\n    for j in range(2):\n        if i == j:\n            break\n        print(i, j)',
              options: [
                '0 1\n1 0',
                '1 0\n2 0\n2 1',
                '0 1\n1 0\n2 0\n2 1',
                'Ничего'
              ],
              correct: 1
            },
            {
              question: 'Что такое итератор?',
              code: '',
              options: [
                'Объект, который можно перебирать в цикле',
                'Переменная цикла',
                'Функция для подсчета итераций',
                'Тип данных'
              ],
              correct: 0
            }
          ]
        }
      }
    ]
  },
  {
    id: 'lab',
    name: 'Лаборатория Функций',
    description: 'Создавай свои инструменты.',
    icon: '🧪',
    xpReward: 800,
    missions: [
      {
        id: 1,
        title: 'Определение функций',
        description: 'Основы создания функций.',
        xpReward: 65,
        type: 'explanation',
        content: {
          explanation: 'Функции — это переиспользуемые блоки кода. При вызове функции создается новый фрейм в стеке.\n\n```python\ndef greet(name):\n    """Возвращает приветствие"""\n    return f"Привет, {name}!"\n\nmessage = greet("Алиса")\nprint(message)\n```\n\nПараметры копируются в локальную область видимости. После завершения функции фрейм уничтожается.',
          codeLines: [
            'def square(x):',
            '    return x * x',
            '',
            'def sum_squares(a, b):',
            '    return square(a) + square(b)',
            '',
            'result = sum_squares(3, 4)',
            'print(result)  # 25'
          ]
        }
      },
      {
        id: 2,
        title: 'Аргументы и параметры',
        description: 'Различные способы передачи аргументов.',
        xpReward: 70,
        type: 'interactive',
        content: {
          explanation: 'Python поддерживает позиционные и именованные аргументы, значения по умолчанию и произвольное количество аргументов.\n\n```python\ndef create_user(name, age=18, *hobbies, **details):\n    print(f"Имя: {name}")\n    print(f"Возраст: {age}")\n    print(f"Хобби: {hobbies}")\n    print(f"Детали: {details}")\n\ncreate_user("Анна", 25, "чтение", "спорт", city="Москва")\n```',
          initialCode: '# Создай функцию, которая принимает любое количество чисел и возвращает их среднее',
          validationType: 'function_test'
        }
      },
      {
        id: 3,
        title: 'Замыкания',
        description: 'Функции, запоминающие окружение.',
        xpReward: 85,
        type: 'practice',
        content: {
          task: 'Создай замыкание, которое считает количество вызовов',
          initialCode: 'def counter():\n    count = 0\n    def increment():\n        # Твой код\n        return count\n    return increment\n\nc = counter()\nprint(c())  # 1\nprint(c())  # 2',
          solution: 'def counter():\n    count = 0\n    def increment():\n        nonlocal count\n        count += 1\n        return count\n    return increment',
          validationType: 'function_test'
        }
      },
      {
        id: 4,
        title: 'Декораторы',
        description: 'Модификация функций без изменения кода.',
        xpReward: 90,
        type: 'explanation',
        content: {
          explanation: 'Декораторы позволяют обернуть функцию для добавления функциональности.\n\n```python\ndef timer(func):\n    import time\n    def wrapper(*args, **kwargs):\n        start = time.time()\n        result = func(*args, **kwargs)\n        print(f"Время: {time.time() - start}")\n        return result\n    return wrapper\n\n@timer\ndef slow_function():\n    import time\n    time.sleep(1)\n    return "Готово"\n```',
          codeLines: [
            'def logger(func):',
            '    def wrapper(*args, **kwargs):',
            '        print(f"Вызов {func.__name__}")',
            '        return func(*args, **kwargs)',
            '    return wrapper',
            '',
            '@logger',
            'def add(a, b):',
            '    return a + b',
            '',
            'print(add(2, 3))'
          ]
        }
      },
      {
        id: 5,
        title: 'Босс: Функциональный вызов',
        description: 'Сразись с функциями высшего порядка!',
        xpReward: 150,
        type: 'boss',
        content: {
          challenges: [
            {
              question: 'Что выведет код?',
              code: 'def outer(x):\n    def inner(y):\n        return x + y\n    return inner\n\nadd5 = outer(5)\nprint(add5(3))',
              options: ['8', '5', '3', 'Ошибка'],
              correct: 0
            },
            {
              question: 'Что такое чистая функция?',
              code: '',
              options: [
                'Функция без побочных эффектов',
                'Функция с декоратором',
                'Встроенная функция',
                'Функция без параметров'
              ],
              correct: 0
            },
            {
              question: 'Какое выражение создает лямбда-функцию?',
              code: '',
              options: [
                'lambda x: x * 2',
                'def(x): return x * 2',
                'function(x) { return x * 2 }',
                'x => x * 2'
              ],
              correct: 0
            }
          ]
        }
      }
    ]
  },
  {
    id: 'city',
    name: 'Город Структур Данных',
    description: 'Списки, словари, множества и кортежи.',
    icon: '🏙️',
    xpReward: 900,
    missions: [
      {
        id: 1,
        title: 'Списки',
        description: 'Упорядоченные коллекции элементов.',
        xpReward: 60,
        type: 'explanation',
        content: {
          explanation: 'Список (list) — это динамический массив ссылок на объекты. В памяти список хранит указатели на элементы.\n\n```python\nnumbers = [1, 2, 3, 4, 5]\nnumbers.append(6)  # O(1) в среднем\nnumbers.insert(0, 0)  # O(n)\n```\n\nСписки мутабельны и могут содержать элементы разных типов.',
          codeLines: [
            'fruits = ["яблоко", "банан", "вишня"]',
            'fruits.append("апельсин")',
            'fruits[1] = "манго"',
            'print(fruits[1:3])',
            'print(len(fruits))'
          ]
        }
      },
      {
        id: 2,
        title: 'Словари',
        description: 'Отображение ключ-значение.',
        xpReward: 70,
        type: 'interactive',
        content: {
          explanation: 'Словарь (dict) реализован как хеш-таблица. Доступ к элементу O(1) в среднем.\n\n```python\nuser = {\n    "name": "Анна",\n    "age": 25,\n    "hobbies": ["чтение", "спорт"]\n}\n\nprint(user["name"])  # Анна\nuser["city"] = "Москва"  # Добавление\n```\n\nКлючи должны быть хешируемыми (неизменяемыми).',
          initialCode: '# Создай словарь для хранения информации о студенте\nstudent = {\n    "name": "Петр",\n    "grades": [85, 90, 78],\n    "active": True\n}\n\n# Добавь средний балл\nstudent["average"] = sum(student["grades"]) / len(student["grades"])\nprint(student)',
          validationType: 'output_contains'
        }
      },
      {
        id: 3,
        title: 'Множества',
        description: 'Уникальные элементы и операции над множествами.',
        xpReward: 65,
        type: 'practice',
        content: {
          task: 'Найди общие элементы в двух списках, используя множества',
          initialCode: 'list1 = [1, 2, 3, 4, 5]\nlist2 = [4, 5, 6, 7, 8]\n\n# Найди пересечение\ncommon = # Твой код\nprint(common)  # Должно быть {4, 5}',
          solution: 'list1 = [1, 2, 3, 4, 5]\nlist2 = [4, 5, 6, 7, 8]\ncommon = set(list1) & set(list2)\nprint(common)',
          validationType: 'output_contains',
          expectedOutput: '{4, 5}'
        }
      },
      {
        id: 4,
        title: 'Генераторы списков',
        description: 'Элегантное создание коллекций.',
        xpReward: 75,
        type: 'interactive',
        content: {
          explanation: 'List comprehension — это компактный способ создания списков.\n\n```python\n# Квадраты чисел от 0 до 9\nsquares = [x**2 for x in range(10)]\n\n# Четные числа\nevens = [x for x in range(20) if x % 2 == 0]\n\n# Матрица\nmatrix = [[i*j for j in range(3)] for i in range(3)]\n```',
          initialCode: '# Создай список длин строк\nwords = ["hello", "world", "python", "code"]\nlengths = [len(word) for word in words]\nprint(lengths)',
          validationType: 'output_contains'
        }
      },
      {
        id: 5,
        title: 'Кортежи',
        description: 'Неизменяемые последовательности.',
        xpReward: 60,
        type: 'explanation',
        content: {
          explanation: 'Кортеж (tuple) — неизменяемый список. Используется для фиксированных наборов данных.\n\n```python\npoint = (10, 20)\nrgb = (255, 128, 0)\n\n# Распаковка\nx, y = point\n\n# Кортеж как ключ словаря\nlocations = {\n    (40.7, -74.0): "Нью-Йорк",\n    (51.5, -0.1): "Лондон"\n}\n```\n\nКортежи занимают меньше памяти и могут быть ключами словаря.',
          codeLines: [
            'person = ("Анна", 25, "Москва")',
            'name, age, city = person',
            'print(f"{name}, {age} лет, {city}")',
            '# person[0] = "Петр"  # Ошибка!'
          ]
        }
      },
      {
        id: 6,
        title: 'Босс: Структурный анализ',
        description: 'Примени все структуры данных в битве!',
        xpReward: 180,
        type: 'boss',
        content: {
          challenges: [
            {
              question: 'Какая структура данных лучше всего подходит для подсчета частоты элементов?',
              code: '',
              options: [
                'Список',
                'Словарь',
                'Множество',
                'Кортеж'
              ],
              correct: 1
            },
            {
              question: 'Что выведет код?',
              code: 'a = [1, 2, 3]\nb = a\na.append(4)\nprint(b)',
              options: [
                '[1, 2, 3]',
                '[1, 2, 3, 4]',
                'None',
                'Ошибка'
              ],
              correct: 1
            },
            {
              question: 'Как удалить дубликаты из списка, сохранив порядок?',
              code: '',
              options: [
                'list(set(lst))',
                'sorted(set(lst), key=lst.index)',
                'list(dict.fromkeys(lst))',
                'lst.unique()'
              ],
              correct: 2
            }
          ]
        }
      }
    ]
  },
  {
    id: 'temple',
    name: 'Храм ООП',
    description: 'Объектно-ориентированное программирование.',
    icon: '🏛️',
    xpReward: 1000,
    missions: [
      {
        id: 1,
        title: 'Классы и объекты',
        description: 'Основы объектно-ориентированного программирования.',
        xpReward: 70,
        type: 'explanation',
        content: {
          explanation: 'Класс — это шаблон для создания объектов. Объект хранит свои атрибуты в словаре __dict__.\n\n```python\nclass Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n    \n    def introduce(self):\n        return f"Меня зовут {self.name}"\n\nanna = Student("Анна", 20)\nprint(anna.introduce())\n```\n\nМетоды класса — это функции, первым параметром получающие экземпляр (self).',
          codeLines: [
            'class Car:',
            '    def __init__(self, brand, model):',
            '        self.brand = brand',
            '        self.model = model',
            '        self.speed = 0',
            '    ',
            '    def accelerate(self):',
            '        self.speed += 10',
            '        return self.speed',
            '',
            'my_car = Car("Toyota", "Camry")',
            'print(my_car.accelerate())'
          ]
        }
      },
      {
        id: 2,
        title: 'Наследование',
        description: 'Создание иерархий классов.',
        xpReward: 80,
        type: 'interactive',
        content: {
          explanation: 'Наследование позволяет создавать классы на основе существующих. Дочерний класс получает все атрибуты и методы родителя.\n\n```python\nclass Animal:\n    def __init__(self, name):\n        self.name = name\n    \n    def speak(self):\n        pass\n\nclass Dog(Animal):\n    def speak(self):\n        return f"{self.name} говорит Гав!"\n\nclass Cat(Animal):\n    def speak(self):\n        return f"{self.name} говорит Мяу!"\n```',
          initialCode: '# Создай класс Rectangle, наследующий от Shape\nclass Shape:\n    def area(self):\n        return 0\n\nclass Rectangle(Shape):\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n    \n    def area(self):\n        return self.width * self.height\n\nrect = Rectangle(5, 3)\nprint(rect.area())',
          validationType: 'output_contains'
        }
      },
      {
        id: 3,
        title: 'Инкапсуляция',
        description: 'Скрытие внутренней реализации.',
        xpReward: 75,
        type: 'practice',
        content: {
          task: 'Создай класс BankAccount с защищенным балансом',
          initialCode: 'class BankAccount:\n    def __init__(self, initial_balance):\n        self.__balance = initial_balance  # Приватный атрибут\n    \n    def deposit(self, amount):\n        if amount > 0:\n            self.__balance += amount\n    \n    def withdraw(self, amount):\n        if 0 < amount <= self.__balance:\n            self.__balance -= amount\n            return amount\n        return 0\n    \n    def get_balance(self):\n        return self.__balance\n\naccount = BankAccount(1000)\naccount.deposit(500)\nprint(account.get_balance())  # 1500\n# print(account.__balance)  # Ошибка!',
          solution: '',
          validationType: 'output_contains',
          expectedOutput: '1500'
        }
      },
      {
        id: 4,
        title: 'Полиморфизм',
        description: 'Единый интерфейс, разная реализация.',
        xpReward: 85,
        type: 'explanation',
        content: {
          explanation: 'Полиморфизм позволяет использовать объекты разных классов через общий интерфейс.\n\n```python\nclass Bird:\n    def fly(self):\n        return "Летает"\n\nclass Airplane:\n    def fly(self):\n        return "Летит на реактивной тяге"\n\nclass Fish:\n    def fly(self):\n        return "Не летает"\n\ndef make_it_fly(obj):\n    return obj.fly()\n\nfor obj in [Bird(), Airplane(), Fish()]:\n    print(make_it_fly(obj))\n```',
          codeLines: [
            'from abc import ABC, abstractmethod',
            '',
            'class PaymentMethod(ABC):',
            '    @abstractmethod',
            '    def pay(self, amount):',
            '        pass',
            '',
            'class CreditCard(PaymentMethod):',
            '    def pay(self, amount):',
            '        return f"Оплачено {amount} картой"',
            '',
            'class PayPal(PaymentMethod):',
            '    def pay(self, amount):',
            '        return f"Оплачено {amount} через PayPal"',
            '',
            'def process_payment(method, amount):',
            '    print(method.pay(amount))'
          ]
        }
      },
      {
        id: 5,
        title: 'Магические методы',
        description: 'Специальные методы Python.',
        xpReward: 90,
        type: 'interactive',
        content: {
          explanation: 'Магические методы (__init__, __str__, __repr__, __add__ и др.) позволяют настраивать поведение объектов.\n\n```python\nclass Vector:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    \n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.y)\n    \n    def __str__(self):\n        return f"Vector({self.x}, {self.y})"\n    \n    def __len__(self):\n        return 2\n\nv1 = Vector(1, 2)\nv2 = Vector(3, 4)\nprint(v1 + v2)  # Vector(4, 6)\n```',
          initialCode: '# Добавь метод __mul__ для умножения вектора на число\nclass Vector:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    \n    def __mul__(self, scalar):\n        return Vector(self.x * scalar, self.y * scalar)\n    \n    def __str__(self):\n        return f"({self.x}, {self.y})"\n\nv = Vector(2, 3)\nprint(v * 3)  # (6, 9)',
          validationType: 'output_contains'
        }
      },
      {
        id: 6,
        title: 'Босс: Архитектор ООП',
        description: 'Создай сложную иерархию классов!',
        xpReward: 200,
        type: 'boss',
        content: {
          challenges: [
            {
              question: 'Что такое MRO (Method Resolution Order)?',
              code: '',
              options: [
                'Порядок вызова методов при множественном наследовании',
                'Метод оптимизации кода',
                'Порядок создания объектов',
                'Регистрация методов в классе'
              ],
              correct: 0
            },
            {
              question: 'Что выведет код?',
              code: 'class A:\n    x = 1\n\nclass B(A):\n    pass\n\nclass C(A):\n    x = 2\n\nclass D(B, C):\n    pass\n\nprint(D.x)',
              options: ['1', '2', 'None', 'Ошибка'],
              correct: 1
            },
            {
              question: 'Какой метод вызывается при использовании len(obj)?',
              code: '',
              options: ['__len__', '__length__', '__sizeof__', '__count__'],
              correct: 0
            }
          ]
        }
      }
    ]
  },
  {
    id: 'architect',
    name: 'Архитектор Кода',
    description: 'Финальное испытание. Создай свой проект!',
    icon: '🔮',
    xpReward: 1500,
    missions: [
      {
        id: 1,
        title: 'Паттерны проектирования',
        description: 'Изучи основные паттерны.',
        xpReward: 100,
        type: 'explanation',
        content: {
          explanation: 'Паттерны проектирования — это типовые решения часто встречающихся проблем.\n\n**Singleton**\n```python\nclass Singleton:\n    _instance = None\n    \n    def __new__(cls):\n        if cls._instance is None:\n            cls._instance = super().__new__(cls)\n        return cls._instance\n```\n\n**Factory**\n```python\nclass AnimalFactory:\n    def create_animal(self, animal_type):\n        if animal_type == "dog":\n            return Dog()\n        elif animal_type == "cat":\n            return Cat()\n```\n\n**Observer**\n```python\nclass Subject:\n    def __init__(self):\n        self._observers = []\n    \n    def attach(self, observer):\n        self._observers.append(observer)\n    \n    def notify(self):\n        for observer in self._observers:\n            observer.update()\n```',
          codeLines: [
            '# Паттерн Strategy',
            'class SortingStrategy:',
            '    def sort(self, data):',
            '        pass',
            '',
            'class QuickSort(SortingStrategy):',
            '    def sort(self, data):',
            '        print("Быстрая сортировка")',
            '        return sorted(data)',
            '',
            'class MergeSort(SortingStrategy):',
            '    def sort(self, data):',
            '        print("Сортировка слиянием")',
            '        return sorted(data)',
            '',
            'class Sorter:',
            '    def __init__(self, strategy):',
            '        self._strategy = strategy',
            '    ',
            '    def sort(self, data):',
            '        return self._strategy.sort(data)'
          ]
        }
      },
      {
        id: 2,
        title: 'Декораторы и контекстные менеджеры',
        description: 'Продвинутые возможности Python.',
        xpReward: 110,
        type: 'interactive',
        content: {
          explanation: `Контекстные менеджеры (with) управляют ресурсами. Декораторы модифицируют поведение функций.\n\n\`\`\`python\nfrom contextlib import contextmanager\n\n@contextmanager\ndef timer():\n    import time\n    start = time.time()\n    yield\n    print(f"Время: {time.time() - start}")\n\nwith timer():\n    # какой-то код\n    time.sleep(1)\n\n# Свой контекстный менеджер\nclass FileManager:\n    def __init__(self, filename):\n        self.filename = filename\n    \n    def __enter__(self):\n        self.file = open(self.filename, 'w')\n        return self.file\n    \n    def __exit__(self, exc_type, exc_val, exc_tb):\n        self.file.close()\n\`\`\``,
          initialCode: '# Создай контекстный менеджер для работы с базой данных',
          validationType: 'function_test'
        }
      },
      {
        id: 3,
        title: 'Метапрограммирование',
        description: 'Код, создающий код.',
        xpReward: 120,
        type: 'practice',
        content: {
          task: 'Создай метакласс, который добавляет логирование ко всем методам',
          initialCode: 'class LoggingMeta(type):\n    def __new__(cls, name, bases, attrs):\n        for key, value in attrs.items():\n            if callable(value):\n                def make_logged(method_name, method):\n                    def logged_method(self, *args, **kwargs):\n                        print(f"Вызов {method_name}")\n                        return method(self, *args, **kwargs)\n                    return logged_method\n                attrs[key] = make_logged(key, value)\n        return super().__new__(cls, name, bases, attrs)\n\nclass MyClass(metaclass=LoggingMeta):\n    def say_hello(self):\n        print("Привет!")\n\nobj = MyClass()\nobj.say_hello()  # Выведет: "Вызов say_hello" и "Привет!"',
          solution: '',
          validationType: 'output_contains'
        }
      },
      {
        id: 4,
        title: 'Асинхронность',
        description: 'Параллельное выполнение кода.',
        xpReward: 130,
        type: 'explanation',
        content: {
          explanation: 'asyncio позволяет писать конкурентный код. async/await — синтаксический сахар для работы с корутинами.\n\n```python\nimport asyncio\n\nasync def fetch_data():\n    print("Начало загрузки...")\n    await asyncio.sleep(2)  # Имитация IO операции\n    print("Загрузка завершена")\n    return {"data": [1, 2, 3]}\n\nasync def main():\n    task1 = fetch_data()\n    task2 = fetch_data()\n    results = await asyncio.gather(task1, task2)\n    print(results)\n\n# Запуск\nasyncio.run(main())\n```\n\nВажно: asyncio не делает код быстрее для CPU-bound задач, только для IO-bound.',
          codeLines: [
            'import asyncio',
            '',
            'async def count():',
            '    print("Начало")',
            '    await asyncio.sleep(1)',
            '    print("Конец")',
            '',
            'async def main():',
            '    await asyncio.gather(',
            '        count(),',
            '        count(),',
            '        count()',
            '    )',
            '',
            'asyncio.run(main())'
          ]
        }
      },
      {
        id: 5,
        title: 'Тестирование и отладка',
        description: 'Пиши надежный код.',
        xpReward: 120,
        type: 'interactive',
        content: {
          explanation: `Юнит-тесты помогают убедиться в корректности кода. unittest и pytest — основные инструменты.\n\n\`\`\`python\nimport unittest\n\ndef add(a, b):\n    return a + b\n\nclass TestMath(unittest.TestCase):\n    def test_add(self):\n        self.assertEqual(add(2, 3), 5)\n        self.assertEqual(add(-1, 1), 0)\n    \n    def test_add_type_error(self):\n        with self.assertRaises(TypeError):\n            add(2, "3")\n\nif __name__ == '__main__':\n    unittest.main()\n\`\`\`\n\nДля отладки используй print, logging или pdb: import pdb; pdb.set_trace()`,
          initialCode: '# Напиши тест для функции divide\ndef divide(a, b):\n    if b == 0:\n        raise ValueError("Деление на ноль")\n    return a / b\n\n# Добавь тесты\nimport unittest\n\nclass TestDivide(unittest.TestCase):\n    def test_divide_normal(self):\n        self.assertEqual(divide(10, 2), 5)\n    \n    def test_divide_by_zero(self):\n        with self.assertRaises(ValueError):\n            divide(10, 0)\n\n# Запусти тесты',
          validationType: 'output_contains'
        }
      },
      {
        id: 6,
        title: 'ФИНАЛЬНЫЙ БОСС: Архитектор',
        description: 'Создай свой проект с нуля!',
        xpReward: 500,
        type: 'boss',
        content: {
          challenges: [
            {
              question: 'Какой принцип SOLID говорит о том, что класс должен иметь только одну причину для изменения?',
              code: '',
              options: [
                'Single Responsibility',
                'Open/Closed',
                'Liskov Substitution',
                'Interface Segregation'
              ],
              correct: 0
            },
            {
              question: 'Что такое цикломатическая сложность?',
              code: '',
              options: [
                'Количество линейно независимых путей в коде',
                'Сложность алгоритма',
                'Количество строк кода',
                'Глубина вложенности циклов'
              ],
              correct: 0
            },
            {
              question: 'Какой паттерн лучше всего подходит для обработки цепочки операций?',
              code: '',
              options: [
                'Chain of Responsibility',
                'Strategy',
                'Observer',
                'Command'
              ],
              correct: 0
            },
            {
              question: 'Что выведет код?',
              code: 'def gen():\n    yield 1\n    yield 2\n    yield 3\n\nprint(list(gen()))',
              options: [
                '[1, 2, 3]',
                'generator object',
                'Ошибка',
                'Ничего'
              ],
              correct: 0
            }
          ]
        }
      }
    ]
  }
]