<p align="center">
  <img src="https://em-content.zobj.net/source/apple/391/tooth_1f9b7.png" width="80" alt="tooth">
</p>

<h1 align="center">Malla Curricular — Odontología UMSS</h1>

<p align="center">
  <b>Detección de Avance Académico · Universidad Mayor de San Simón</b>
</p>

<p align="center">
  <a href="#">
    <img src="https://img.shields.io/badge/Carrera-Odontología-2e7d52?style=for-the-badge&logo=google-scholar&logoColor=white" alt="Carrera">
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/Materias-43-4caf6a?style=for-the-badge" alt="Materias">
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/Años-5-81c995?style=for-the-badge" alt="Años">
  </a>
  <a href="#">
    <img src="https://img.shields.io/badge/Tech-Vanilla%20JS%20·%20CSS-b9e4c9?style=for-the-badge&logo=javascript&logoColor=2c3e36" alt="Tech">
  </a>
</p>

---

Herramienta interactiva para visualizar y hacer seguimiento del avance académico en la carrera de **Odontología** de la **UMSS**. Permite marcar materias aprobadas, ver prerequisitos, y acompañar tu progreso hasta la graduación.

---

## ✨ Características

| Característica | Descripción |
|:---:|:---|
| 🎓 **Malla Interactiva** | 43 materias organizadas en 5 años con cards clickeables |
| 🔗 **Cadena de Prereqs** | Al pasar el cursor se iluminan prerequisitos (🟡) y dependientes (🔵) |
| 🔍 **Buscador** | Busca por nombre o código de materia (`Ctrl + K`) |
| 📋 **Panel de Detalle** | Click en `ℹ` para ver info completa, prereqs y materias que habilita |
| 💾 **Persistencia** | Progreso guardado en Local Storage del navegador |
| 🎯 **Progreso Visual** | Anillo SVG con porcentaje + barras de avance por año |
| 🎉 **Celebraciones** | Confetti y toasts al alcanzar 25%, 50%, 75% y 100% |
| ✅ **Animaciones** | Ripple al click, pulso al desbloquear, bounce al aprobar |

---

## 📂 Estructura

```
malla-odontologia-umss/
├── index.html            # Entry point
├── assets/
│   ├── style.css         # Diseño y animaciones
│   ├── script.js         # Lógica, datos y features interactivos
│   └── icons/            # Favicons y manifiesto
└── README.md
```

---

## 🚀 Uso

```bash
# 1. Clonar el repositorio
git clone https://github.com/Bass-avg/malla-odontologia-umss.git

# 2. Abrir en el navegador
start index.html
```

> **No requiere dependencias ni build.** Solo HTML, CSS y JavaScript vanilla.

---

## 🎨 Diseño

| Token | Color | Uso |
|:---|:---|:---|
| `--odon-green-dark` | `#2e7d52` | Títulos, acentos principales |
| `--odon-green-mid` | `#4caf6a` | Bordes activos, botones hover |
| `--odon-green-light` | `#81c995` | Barras laterales de cards |
| `--odon-green-pastel` | `#b9e4c9` | Fondos suaves |
| `--odon-cream` | `#fdfaf6` | Fondo de cards |
| `--odon-lavender` | `#e8dff5` | Acento pastel alternativo |
| `--odon-peach` | `#fce4d6` | Acento pastel cálido |

**Tipografía:** `Playfair Display` (títulos) · `Poppins` (cuerpo)

---

## 🦷 Plan de Estudios

<details>
<summary><b>Año 1</b> — 6 materias</summary>

| Código | Materia |
|:---|:---|
| ANH100 | Anatomía Humana |
| BIO100 | Bioquímica |
| EMG100 | Embriología y Genética |
| HIS100 | Histología |
| ESI100 | Estomatología Social e Investigación I |
| QUE100 | Quechua |

</details>

<details>
<summary><b>Año 2</b> — 8 materias</summary>

| Código | Materia | Prerequisito |
|:---|:---|:---|
| AND200 | Anatomía Dentaria | — |
| FIG200 | Fisiología General | ANH100 |
| PAG200 | Patología General | HIS100 |
| SEG200 | Semiología General | — |
| MII200 | Microbiología e Inmunología | BIO100 |
| MOT200 | Materiales Odontológicos | — |
| ESI200 | Estomatología Social e Investigación II | ESI100 |
| PSA200 | Psicología Aplicada a la Estomatología | — |

</details>

<details>
<summary><b>Año 3</b> — 11 materias</summary>

| Código | Materia | Prerequisito |
|:---|:---|:---|
| CIB300 | Cirugía Bucal I | — |
| FTE300 | Farmacología Terapéutica | MII200 |
| ODE300 | Operatoria Dental y Endodoncia I | MOT200 |
| PAE300 | Patología Estomatológica | PAG200 |
| PER300 | Periodoncia I | — |
| PSF300 | Prostodoncia Fija I | AND200 |
| PSR300 | Prostodoncia Removible I | — |
| RAD300 | Radiología I | — |
| SEE300 | Semiología Estomatológica | SEG200 |
| OCL300 | Oclusión | — |
| FIP300 | Fisiopatología | FIG200 |

</details>

<details>
<summary><b>Año 4</b> — 8 materias</summary>

| Código | Materia | Prerequisito |
|:---|:---|:---|
| CIB400 | Cirugía Bucal II | CIB300 |
| ODO400 | Odontopediatría I | — |
| ODE400 | Operatoria Dental y Endodoncia II | ODE300 |
| ORT400 | Ortodoncia I | — |
| PER400 | Periodoncia II | — |
| PSF400 | Prostodoncia Fija II | PSF300 |
| PSR400 | Prostodoncia Removible II | PSR300 |
| RAD400 | Radiología II | RAD300 |

</details>

<details>
<summary><b>Año 5</b> — 10 materias</summary>

| Código | Materia | Prerequisito |
|:---|:---|:---|
| ODO500 | Odontopediatría II | ODO400 |
| ORT500 | Ortodoncia II | ORT400 |
| CIB500 | Cirugía Bucal III | CIB400 |
| OLD500 | Odontología Legal Forense y Deontología | — |
| ODE500 | Operatoria Dental y Endodoncia III | ODE400 |
| PER500 | Periodoncia III | PER400 |
| PSF500 | Prostodoncia Fija III | PSF400 |
| PSR500 | Prostodoncia Removible III | PSR400 |
| INR500 | Internado Rotatorio | — |
| ESI500 | Estomatología Social e Investigación III | — |

</details>

---

<p align="center">
  <i>「 Tu sonrisa empieza aquí 」
      Sr.Bass
  </i> 🦷
</p>
