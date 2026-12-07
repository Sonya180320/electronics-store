# Інтернет-магазин електроніки (Electronics Store)

Web-орієнтована інформаційна система для автоматизації продажу електроніки та побутової техніки. Дозволяє покупцям переглядати каталог, порівнювати характеристики та оформлювати замовлення онлайн, а менеджерам — керувати асортиментом і обробляти заявки.

## Моделі процесів

Для процесу оформлення та обробки замовлення в інтернет-магазині Electronics Store розроблено BPMN 2.0 діаграму.

- [Переглянути BPMN-діаграму (PNG)](docs/diagrams/BPMN_Electronics_Store.png)
- [Завантажити редаговану BPMN-діаграму (Draw.io)](docs/diagrams/BPMN_Electronics_Store.drawio)

## Architecture

Архітектура системи Electronics Store представлена трьома UML-діаграмами, які описують функціональні можливості, структуру та взаємодію компонентів системи.

### Use Case Diagram

Діаграма відображає основних акторів системи та їхні можливості: покупку товарів, керування замовленнями, адміністрування каталогу, оплату й доставку.

- [PlantUML-файл](docs/diagrams/use_case.puml)
- [PNG-зображення](docs/diagrams/use_case.png)

![Use Case Diagram](docs/diagrams/use_case.png)

### Class Diagram

Діаграма показує основні класи системи, їхні атрибути, методи та зв'язки між ними.

- [PlantUML-файл](docs/diagrams/class.puml)
- [PNG-зображення](docs/diagrams/class.png)

![Class Diagram](docs/diagrams/class.png)

### Sequence Diagram

Діаграма відображає послідовність взаємодії компонентів системи під час оформлення замовлення, включаючи перевірку товарів, оплату, збереження замовлення та передачу даних для доставки.

- [PlantUML-файл](docs/diagrams/sequence_checkout.puml)
- [PNG-зображення](docs/diagrams/sequence_checkout.png)

![Sequence Diagram](docs/diagrams/sequence_checkout.png)
