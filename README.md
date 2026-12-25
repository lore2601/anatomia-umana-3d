# Atlante di anatomia umana 3D

Il corpo umano, uomo e donna, da ruotare, ingrandire e cliccare nel browser. Gratuito, in italiano, senza registrazione.

**[Apri l'atlante](https://lore2601.github.io/anatomia-umana-3d/)**

![Corpo umano in 3D, metà scheletro e metà muscoli, con i nomi delle strutture](anteprima.jpg)

> [!WARNING]
> **Questo è un esperimento sviluppato con Claude**, l'intelligenza artificiale di Anthropic: codice e testi sono stati scritti con l'IA. È un progetto personale, non un prodotto di Anthropic.
>
> L'IA può sbagliare, confondere strutture simili o inventare dettagli che sembrano veri. I testi non sono stati rivisti da un medico o da un docente di anatomia: non affidarti al 100% a quello che leggi e verifica sempre su un manuale. L'atlante serve a studiare, non per diagnosi, cure o decisioni sulla salute.

## Che cosa contiene

- Ossa, muscoli, legamenti, organi, vasi, nervi, linfatico ed encefalo, ognuno con la sua scheda
- Due livelli di lettura: semplice e approfondito
- Vista 3D e tavola 2D, dissezione a strati, tagli e ricerca
- Animazioni su cuore, respiro, digestione, reni, udito, vista e altri processi
- «E se…?»: 12 situazioni da cambiare con i cursori, tra cui coronaria che si restringe, ictus, asma, diabete, polmonite, calcoli renali. Sono modelli semplificati, con fonti e stime dichiarate in pagina
- Laboratori: cervello, TAC, radiografia, ago virtuale
- Quiz

## Avvio in locale

Non c'è niente da installare o compilare. Serve solo un server di file statici:

```sh
python3 -m http.server 8000
```

Poi apri `http://localhost:8000`.

## Licenze

| Parte | Licenza |
| --- | --- |
| Codice (`index.html`, `stile.css`, `js/`) | [MIT](LICENSE) |
| Dati 3D e testi (`dati/`, testi in `js/`) | [CC BY-SA 4.0](LICENSE-DATI) |
| three.js 0.170.0 (`lib/three/`) | [MIT](lib/three/LICENSE.txt) |
| Alegreya e Alegreya Sans (`lib/caratteri/`) | [SIL OFL 1.1](lib/caratteri/OFL-alegreya.txt) |

### Modelli 3D di partenza

- BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International ([licenza](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html)). Prima edizione: BodyParts3D - The Database Center for Life Science - CC-BY-SA 2.1 Japan.
- [Z-Anatomy](https://www.z-anatomy.com/) - The libre 3D atlas of anatomy - CC-BY-SA 4.0, nell'esportazione di [nqwrc/3d-anatomy](https://github.com/nqwrc/3d-anatomy). Comprende:
  - Cranial Nerves and Foramina - by University of Dundee, CAHID - CC-BY 4.0
  - [Brain for Blender](https://brainder.org/research/brain-for-blender/) di Anderson Winkler, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/deed.it)
- [3D Reference Organ Set for United, Female, v1.5](https://doi.org/10.48539/HBM352.BTSQ.586) di Kristen Browne e Heidi Schlehlein, [Human Reference Atlas](https://humanatlas.io/3d-reference-library), HuBMAP, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.it), dalla conversione di [slorksmo/Human-Atlas](https://github.com/slorksmo/Human-Atlas) (MIT).
- [Visible Human Full-Skeleton 3D Bone Models](https://doi.org/10.57967/hf/10464) di S. H. Alavi e M. Asseln, 2026, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.it): scheletro femminile. Nasce dalla TAC allineata di T. E. Andreassen e altri, [Three Dimensional Lower Extremity Musculoskeletal Geometry of the Visible Human Female and Male](https://doi.org/10.1038/s41597-022-01905-2), Scientific Data 10, 34 (2023), CC BY 4.0.
- [Visible Human Female, Final 3D STL Models](https://doi.org/10.56902/COB.vh.2022.0) di T. E. Andreassen, D. R. Hume, L. D. Hamilton, K. E. Walker, S. E. Higinbotham e K. B. Shelburne, Center for Orthopaedic Biomechanics, University of Denver, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.it): muscoli di anche e gambe della donna. Metodo: [Three Dimensional Lower Extremity Musculoskeletal Geometry of the Visible Human Female and Male](https://doi.org/10.1038/s41597-022-01905-2) e [An Automated Process for 2D and 3D Finite Element Overclosure and Gap Adjustment using Radial Basis Function Networks](https://doi.org/10.48550/arXiv.2209.06948).

Modifiche: gli archivi sono stati riuniti in un solo corpo, allineati, semplificati e colorati; sono state aggiunte le linee di flusso. Lo scheletro femminile è stato rimesso in piedi; la mano destra è la sinistra specchiata, i gomiti sono completati, il cranio è quello del modello maschile portato sulla superficie di quello vero, con i confini tra le ossa stimati, mentre denti, dita, cartilagini, vasi, nervi e gran parte dei muscoli della donna sono adattati dal modello maschile; 38 muscoli per lato di anche e gambe seguono la superficie di quelli veri, rimessi in piedi, con i tendini del modello maschile; organi e grandi vasi del tronco seguono la posizione di quelli del corpo femminile. Ossicini, membrana del timpano, tuba uditiva, coclea, canali semicircolari, nervi cocleare e vestibolare e pelvi renale, più uretra, capelli, palpebre e pelle delle dita dei piedi della donna, sono stati modellati da zero su misure anatomiche medie; il setto pellucido è costruito sullo spazio tra corpo calloso e fornice del modello. Sono ricostruzioni plausibili, non scansioni.

I componenti con licenza non commerciale presenti in alcune raccolte di partenza non sono inclusi.
