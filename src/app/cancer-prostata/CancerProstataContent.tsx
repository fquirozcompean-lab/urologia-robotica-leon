"use client";
import RevisionMedica from "@/components/RevisionMedica";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import WAButton from "@/components/WAButton";
import { WA_DR } from "@/lib/contactos";
import { motion } from "framer-motion";
import { trackWhatsApp } from "@/lib/analytics";
import WASelectorLink from "@/components/WASelectorLink";

const WA_MSG = "Hola Dr. Quiroz, quiero agendar una consulta por cáncer de próstata.";


const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  className?: string;
  children: React.ReactNode;
};

const Button = ({ className = "", children, ...props }: ButtonProps) => (
  <motion.button
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.97 }}
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    {...(props as any)}
    className={
      "px-5 py-2 rounded-2xl font-medium shadow-sm transition-all hover:shadow-md active:scale-[0.98] " +
      className
    }
  >
    {children}
  </motion.button>
);

type CardProps = {
  className?: string;
  children: React.ReactNode;
};

const Card = ({ className = "", children }: CardProps) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className={
      "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-lg transition " +
      className
    }
  >
    {children}
  </motion.div>
);

function FAQItem({
  q,
  children,
  highlight,
}: {
  q: string;
  children: React.ReactNode;
  highlight?: boolean;
}) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`rounded-2xl border p-5 shadow-sm ${
        highlight ? "bg-teal-50 border-teal-300" : "bg-white border-slate-200"
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left font-medium flex items-center justify-between"
      >
        <span>{q}</span>
        <span className="text-slate-500 ml-4 flex-shrink-0">{open ? "−" : "+"}</span>
      </button>
      <div hidden={!open} className="mt-3 text-sm text-slate-700 leading-relaxed">
          {children}
        </div>
    </motion.div>
  );
}

export default function CancerProstataContent() {
  return (
    <div className="bg-white text-gris-profundo">
      <main>
        {/* BREADCRUMB */}
        <div className="bg-petroleo px-4 pt-4 pb-2">
          <div className="max-w-6xl mx-auto">
            <nav className="text-xs text-editorial/60 font-sans" aria-label="breadcrumb">
              <Link href="/" className="hover:text-editorial transition">Inicio</Link>
              <span className="mx-2">›</span>
              <span className="text-editorial/90">Cáncer de Próstata</span>
            </nav>
          </div>
        </div>

        {/* HERO */}
        <section className="relative bg-petroleo text-editorial py-24 px-4">
          <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-quirurgico to-acero" />
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative max-w-5xl mx-auto text-center"
          >
            <p className="text-quirurgico-claro font-sans font-semibold text-sm uppercase tracking-widest mb-4">
              Urología Oncológica · León, Guanajuato
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-sans leading-tight mb-6">
              Cáncer de Próstata: Diagnóstico y Tratamiento Especializado en León
            </h1>
            <p className="text-xl md:text-2xl font-serif text-editorial/85 leading-relaxed max-w-3xl mx-auto mb-4">
              Detección temprana y tratamiento de precisión. Urólogo oncólogo certificado, con alta especialidad en el INCan y formación en cirugía robótica en el Hospital Israelita Albert Einstein (Brasil).
            </p>
            <p className="text-quirurgico-claro font-sans font-medium italic mb-10">
              &ldquo;El diagnóstico temprano transforma el pronóstico del cáncer de próstata.&rdquo;
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <WASelectorLink mensaje={WA_MSG} motivo="cancer-prostata">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 bg-acero text-editorial px-8 py-4 rounded-lg font-bold font-sans hover:bg-acero/90 transition-colors shadow-lg cursor-pointer"
                >
                  Agendar consulta por WhatsApp
                </motion.div>
              </WASelectorLink>
            </div>
          </motion.div>
        </section>

        <RevisionMedica />


        {/* DATOS CLAVE */}
        <section className="bg-white py-14">
          <div className="mx-auto max-w-6xl px-4">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-10"
            >
              <h2 className="text-3xl font-bold text-slate-900">
                ¿Qué es el cáncer de próstata?
              </h2>
              <p className="mt-4 text-slate-700 leading-relaxed max-w-3xl">
                El cáncer de próstata es el tumor maligno{" "}
                <strong>más frecuente en hombres mexicanos</strong> —después del cáncer de piel— y
                la <strong>primera causa de muerte por cáncer en hombres en México</strong>{" "}
                (GLOBOCAN 2022, Agencia Internacional para la Investigación del Cáncer; INEGI). Se origina en las células de la
                glándula prostática y en sus etapas tempranas generalmente{" "}
                <strong>no produce síntomas</strong>, por eso la detección oportuna es
                fundamental. El <strong>antígeno prostático específico (PSA)</strong> es
                una proteína producida por la próstata que se mide con un sencillo análisis de
                sangre; cuando sus niveles se elevan puede ser una señal temprana que amerita
                evaluación.
              </p>
              <p className="mt-3 text-slate-700 leading-relaxed max-w-3xl">
                La buena noticia: cuando se detecta en etapa localizada, la tasa de supervivencia
                a 5 años <strong>supera el 98%</strong>. El diagnóstico a tiempo y un tratamiento
                especializado hacen la diferencia.
              </p>
              <Image
                src="/images/cancer-prostata/que-es-cancer-prostata.webp"
                alt="Infografía: qué es el cáncer de próstata — células de la glándula prostática que crecen sin control, ubicada debajo de la vejiga"
                width={1080}
                height={1080}
                className="mt-8 rounded-2xl border border-slate-200 shadow-sm w-full max-w-xl mx-auto h-auto"
              />
              <p className="mt-6 text-sm text-slate-600">
                ¿No tienes claro qué es la próstata o cómo distinguir un problema de otro?{" "}
                <Link
                  href="/que-es-la-prostata"
                  className="text-acero font-medium hover:underline"
                >
                  Empieza por lo básico: ¿qué es la próstata? →
                </Link>
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-3 gap-5">
              {[
                {
                  stat: "1 de cada 8",
                  desc: "hombres desarrollará cáncer de próstata en su vida",
                  color: "border-indigo-300 bg-indigo-50",
                },
                {
                  stat: ">98%",
                  desc: "tasa de supervivencia a 5 años en enfermedad localizada",
                  color: "border-teal-300 bg-teal-50",
                },
                {
                  stat: "Sin síntomas",
                  desc: "en la gran mayoría de los casos en etapa inicial",
                  color: "border-amber-300 bg-amber-50",
                },
              ].map((item) => (
                <motion.div
                  key={item.stat}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className={`rounded-2xl border p-6 text-center shadow-sm ${item.color}`}
                >
                  <p className="text-4xl font-bold text-indigo-800">{item.stat}</p>
                  <p className="mt-2 text-sm text-slate-700">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FACTORES DE RIESGO */}
        <section className="bg-slate-50 py-14">
          <div className="mx-auto max-w-6xl px-4">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl font-bold mb-8"
            >
              Factores de riesgo
            </motion.h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  title: "Edad mayor de 50 años",
                  desc: "El riesgo aumenta significativamente a partir de los 50 años. Con antecedentes familiares, la vigilancia inicia desde los 40-45.",
                },
                {
                  title: "Antecedentes familiares",
                  desc: "Tener un padre, hermano o hijo con cáncer de próstata duplica el riesgo. El riesgo es mayor si el familiar fue diagnosticado antes de los 65 años.",
                },
                {
                  title: "Predisposición genética",
                  desc: "Mutaciones en genes BRCA1/BRCA2 y Lynch aumentan el riesgo. También se asocian con formas más agresivas de la enfermedad.",
                },
                {
                  title: "Obesidad y estilo de vida",
                  desc: "La obesidad se asocia con formas más agresivas de la enfermedad. La relación con la dieta es menos clara; una alimentación saludable y la actividad física ayudan a la salud en general.",
                },
              ].map((r) => (
                <Card key={r.title}>
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mb-3">
                    <span className="text-red-600 text-lg font-bold">!</span>
                  </div>
                  <h3 className="font-semibold text-slate-900">{r.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{r.desc}</p>
                </Card>
              ))}
            </div>
            <Image
              src="/images/cancer-prostata/que-tan-comun-es.webp"
              alt="Infografía: qué tan común es el cáncer de próstata — aproximadamente 1 de cada 8 hombres será diagnosticado en su vida, por eso los chequeos son importantes"
              width={1080}
              height={1080}
              className="mt-10 rounded-2xl border border-slate-200 shadow-sm w-full max-w-xl mx-auto h-auto"
            />
            <p className="mt-6 text-sm text-slate-600 max-w-3xl">
              ¿Se puede reducir el riesgo o prevenirlo?{" "}
              <Link href="/prevencion-cancer-prostata" className="text-acero font-medium hover:underline">
                Prevención del cáncer de próstata: qué funciona y qué es mito →
              </Link>
            </p>
          </div>
        </section>

        {/* SÍNTOMAS */}
        <section id="sintomas" className="bg-white py-14">
          <div className="mx-auto max-w-6xl px-4">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl font-bold mb-8"
            >
              Síntomas
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <p className="text-slate-600 text-sm mb-5">
                  En etapas tempranas el cáncer de próstata generalmente{" "}
                  <strong>no produce síntomas</strong>. Cuando aparecen, pueden incluir:
                </p>
                <ul className="space-y-3">
                  {[
                    "Flujo urinario débil o interrumpido",
                    "Dificultad para iniciar o detener la orina",
                    "Necesidad frecuente de orinar, especialmente de noche (nicturia)",
                    "Sensación de que la vejiga no se vacía completamente",
                    "Sangre en la orina (hematuria) o en el semen (hematospermia)",
                    "Dolor o ardor al orinar o eyacular",
                    "Disfunción eréctil de inicio reciente",
                    "Dolor en cadera, espalda o pelvis (puede indicar enfermedad avanzada)",
                  ].map((s) => (
                    <li key={s} className="flex items-start gap-3 text-sm text-slate-700">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-indigo-100 flex-shrink-0 flex items-center justify-center text-indigo-700 text-xs font-bold">
                        ✓
                      </span>
                      {s}
                    </li>
                  ))}
                </ul>
                <Image
                  src="/images/cancer-prostata/sintomas-cancer-prostata.webp"
                  alt="Infografía: síntomas del cáncer de próstata — necesidad frecuente de orinar, flujo débil, sangre en orina o semen, dolor pélvico y problemas de erección"
                  width={1080}
                  height={1080}
                  className="mt-6 rounded-2xl border border-slate-200 shadow-sm w-full h-auto"
                />
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="rounded-2xl bg-amber-50 border border-amber-200 p-6 shadow-sm"
              >
                <h3 className="font-bold text-amber-800 text-lg mb-3">
                  ¿Por qué es importante el antígeno prostático (PSA)?
                </h3>
                <p className="text-sm text-amber-900 leading-relaxed">
                  Muchos síntomas urinarios como los listados también pueden deberse a{" "}
                  <strong>hiperplasia prostática benigna (HBP)</strong>, que no es cáncer.
                  Por eso, <strong>no esperes a tener síntomas</strong>: la prueba de antígeno
                  prostático en sangre, junto con la exploración
                  física, permite detectar el cáncer de próstata en etapas donde es
                  curable.
                </p>
                <p className="mt-4 text-sm text-amber-900 leading-relaxed">
                  <strong>Recomendación:</strong> revisa tu antígeno prostático a partir de los{" "}
                  <strong>50 años</strong> (o desde los 40-45 si tienes factores de riesgo). Según el
                  resultado, se repite cada 1 a 2 años o con un intervalo mayor.
                </p>
                <div className="mt-5">
                  <WASelectorLink mensaje={"Hola Dr. Quiroz, quiero solicitar una prueba de antígeno prostático."} motivo="psa">
                    <Button className="bg-amber-700 text-white hover:bg-amber-800 text-sm">
                      Solicitar prueba de antígeno prostático
                    </Button>
                  </WASelectorLink>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* DIAGNÓSTICO */}
        <section id="diagnostico" className="bg-slate-50 py-14">
          <div className="mx-auto max-w-6xl px-4">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl font-bold mb-3"
            >
              Diagnóstico
            </motion.h2>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="text-slate-600 mb-8 max-w-2xl"
            >
              Un diagnóstico preciso determina el tipo de tratamiento más adecuado. El proceso
              es sistemático y personalizado:
            </motion.p>

            {/* ANTÍGENO PROSTÁTICO (PSA) ELEVADO: ANTES DE LA BIOPSIA */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-10 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm"
            >
              <h3 className="text-xl md:text-2xl font-bold text-slate-900">
                ¿Te salió el antígeno prostático (PSA) elevado? Antes de una biopsia, estos
                son los pasos
              </h3>
              <p className="mt-2 text-slate-700 leading-relaxed max-w-3xl">
                Un solo resultado de antígeno prostático alto <strong>no es motivo para hacer una biopsia de
                inmediato</strong>. Seguir un orden evita biopsias innecesarias y, cuando sí se
                necesita, permite hacerla de forma más precisa.
              </p>
              <ol className="mt-6 grid md:grid-cols-3 gap-5">
                <li className="rounded-xl bg-slate-50 p-5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-acero text-white font-bold text-sm">
                    1
                  </span>
                  <h4 className="mt-3 font-semibold text-slate-900">Confirmar la elevación</h4>
                  <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                    Se repite el PSA unas semanas después, en condiciones adecuadas. Puede
                    subir de forma pasajera por una infección urinaria o prostatitis, una
                    eyaculación reciente, ejercicio intenso como andar en bicicleta, o una
                    sonda o estudio urológico reciente. Si había una infección, se trata
                    primero y luego se repite.{" "}
                    <Link
                      href="/valores-antigeno-prostatico-edad"
                      className="text-acero font-medium hover:underline"
                    >
                      Valores de antígeno prostático según la edad →
                    </Link>
                  </p>
                </li>
                <li className="rounded-xl bg-slate-50 p-5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-acero text-white font-bold text-sm">
                    2
                  </span>
                  <h4 className="mt-3 font-semibold text-slate-900">
                    Si persiste elevado: resonancia magnética
                  </h4>
                  <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                    La resonancia multiparamétrica de próstata da más información: muestra si
                    hay zonas sospechosas y las clasifica con la escala PI-RADS. Junto con la
                    densidad del PSA y el tacto rectal, ayuda a decidir si la biopsia es
                    necesaria.{" "}
                    <Link
                      href="/resonancia-magnetica-prostata"
                      className="text-acero font-medium hover:underline"
                    >
                      Conoce la resonancia de próstata →
                    </Link>
                  </p>
                </li>
                <li className="rounded-xl bg-slate-50 p-5">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-acero text-white font-bold text-sm">
                    3
                  </span>
                  <h4 className="mt-3 font-semibold text-slate-900">
                    Biopsia solo si está indicada
                  </h4>
                  <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                    Si la resonancia o el contexto clínico lo justifican, la biopsia se dirige
                    a las zonas sospechosas (fusión cognitiva con la resonancia). En algunos
                    pacientes con resonancia sin hallazgos relevantes, se puede continuar con
                    vigilancia del PSA en lugar de biopsiar.{" "}
                    <Link
                      href="/biopsia-de-prostata"
                      className="text-acero font-medium hover:underline"
                    >
                      Cómo es la biopsia →
                    </Link>
                  </p>
                </li>
              </ol>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  step: "01",
                  title: "Antígeno prostático específico (PSA)",
                  desc: "Análisis de sangre que mide los niveles de PSA. Valores elevados (> 4 ng/mL, aunque depende de la edad y volumen prostático) pueden indicar cáncer, HBP o prostatitis. Un valor alto aislado se confirma con una segunda medición.",
                },
                {
                  step: "02",
                  title: "Tacto rectal digital (TRD)",
                  desc: "Exploración física que permite palpar la próstata y detectar nódulos, induración o asimetría sugestivos de malignidad.",
                },
                {
                  step: "03",
                  title: "RM Multiparamétrica (mpRM)",
                  desc: "Estudio de imagen de alta resolución que identifica lesiones sospechosas dentro de la próstata, guía la biopsia y contribuye a la estadificación (PI-RADS).",
                },
                {
                  step: "04",
                  title: "Biopsia de próstata",
                  desc: "Obtención de muestras de tejido prostático guiada por ultrasonido y, cuando hay resonancia, dirigida a las zonas sospechosas (fusión cognitiva) para confirmación histológica.",
                },
                {
                  step: "05",
                  title: "Clasificación Gleason / ISUP",
                  desc: "El grado histológico (Gleason 6-10 / Grupos ISUP 1-5) determina la agresividad del tumor y orienta las decisiones de tratamiento.",
                },
                {
                  step: "06",
                  title: "Estadificación TNM",
                  desc: "Evaluación de la extensión local (T), ganglionar (N) y a distancia (M) mediante resonancia, tomografía, gammagrama óseo o PET-PSMA, según el riesgo.",
                },
              ].map((d) => (
                <Card key={d.step}>
                  <div className="text-3xl font-bold text-indigo-400 mb-2">{d.step}</div>
                  <h3 className="font-semibold text-slate-900">{d.title}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{d.desc}</p>
                </Card>
              ))}
            </div>
            <Image
              src="/images/cancer-prostata/como-se-detecta-cancer-prostata.webp"
              alt="Infografía: cómo se detecta el cáncer de próstata — prueba de antígeno prostático (PSA) en sangre, examen rectal y biopsia de próstata"
              width={1072}
              height={840}
              className="mt-10 rounded-2xl border border-slate-200 shadow-sm w-full max-w-2xl mx-auto h-auto"
            />
          </div>
        </section>

        {/* TRATAMIENTO */}
        <section id="tratamiento" className="bg-white py-14">
          <div className="mx-auto max-w-6xl px-4">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl font-bold mb-3"
            >
              El tratamiento correcto es el que se adapta a tu caso
            </motion.h2>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="text-slate-600 mb-3 max-w-3xl"
            >
              No existe un único tratamiento universal para el cáncer de próstata. Para cáncer localizado,
              la cirugía robótica y la radioterapia ofrecen tasas de curación equivalentes a largo plazo.
              La elección depende del estadio, el grado histológico (ISUP/Gleason), el PSA, tu edad,
              tu estado de salud y — muy importante — tus prioridades personales.
            </motion.p>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 mb-8 max-w-3xl"
            >
              <p className="text-sm text-slate-600 leading-relaxed">
                <span className="font-semibold text-slate-800">Lo que determina el plan de tratamiento:</span>{" "}
                estadio clínico (T1–T4), grado ISUP (1–5), nivel de PSA, número de cilindros positivos
                en biopsia, edad y expectativa de vida, comorbilidades, y tus preferencias respecto a
                efectos secundarios posibles (función sexual, urinaria e intestinal).
              </p>
            </motion.div>

            <Image
              src="/images/cancer-prostata/tratamientos-cancer-prostata.webp"
              alt="Infografía: opciones de tratamiento del cáncer de próstata — vigilancia activa, cirugía, radioterapia y terapia hormonal según etapa y riesgo"
              width={1080}
              height={1080}
              className="mb-10 rounded-2xl border border-slate-200 shadow-sm w-full max-w-2xl mx-auto h-auto"
            />

            {/* 4 OPCIONES */}
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                {
                  tag: "Riesgo muy bajo / bajo · ISUP 1",
                  tagColor: "bg-green-100 text-green-700",
                  title: "Vigilancia Activa",
                  body: "Para cánceres de muy bajo o bajo riesgo, el tratamiento inmediato no mejora la supervivencia y sí puede generar efectos secundarios innecesarios. La vigilancia activa no es 'no hacer nada' — es un protocolo riguroso con PSA cada 3–6 meses, resonancia magnética y biopsias periódicas. Se interviene si hay progresión.",
                  note: "Las guías AUA, EAU y NCCN la recomiendan como primera opción en ISUP 1 con buen perfil clínico.",
                },
                {
                  tag: "Riesgo intermedio / alto · Localizado",
                  tagColor: "bg-blue-100 text-blue-700",
                  title: "Prostatectomía Robótica (Da Vinci)",
                  body: "Cuando la cirugía es la opción adecuada para tu caso, la vía robótica ofrece ventajas quirúrgicas importantes: visión 3D magnificada, gran precisión, preservación de nervios, mínimo sangrado y hospitalización de 1–2 días. El Dr. Quiroz la realiza con el sistema Da Vinci en Hospital Ángeles León; se formó en cirugía robótica en el Hospital Israelita Albert Einstein (Brasil) y en urología oncológica en el INCan.",
                  note: "Ventaja clave: el PSA se vuelve indetectable en las semanas siguientes a la cirugía, lo que permite detectar una recurrencia de forma temprana y precisa.",
                },
                {
                  tag: "Riesgo intermedio / alto · Localizado o localmente avanzado",
                  tagColor: "bg-purple-100 text-purple-700",
                  title: "Radioterapia (IMRT / Braquiterapia)",
                  body: "Oncológicamente equivalente a la cirugía en cáncer localizado a 10–15 años de seguimiento. Es la opción preferida en pacientes con contraindicaciones quirúrgicas, próstata grande o preferencia personal. En riesgo alto y localmente avanzado, se combina con hormonoterapia (deprivación androgénica) durante 2–3 años.",
                  note: "No requiere anestesia general. El perfil de efectos secundarios es diferente al de la cirugía — no mejor ni peor, sino distinto.",
                },
                {
                  tag: "Enfermedad avanzada o metastásica",
                  tagColor: "bg-orange-100 text-orange-700",
                  title: "Hormonoterapia y tratamiento sistémico",
                  body: "La deprivación androgénica (análogos o antagonistas de LHRH) es la base del tratamiento en enfermedad avanzada. Se combina con nuevos agentes hormonales de segunda generación (enzalutamida, abiraterona, apalutamida) y, en algunos casos, quimioterapia (docetaxel) o terapia con radioligandos dirigidos a PSMA (lutecio-177). El objetivo en esta etapa es control de la enfermedad y calidad de vida.",
                  note: "El cáncer de próstata metastásico es hoy tratable durante muchos años gracias a los avances en tratamiento sistémico.",
                },
              ].map((t) => (
                <Card key={t.title}>
                  <span className={`inline-block text-xs font-semibold px-2 py-1 rounded-full mb-3 ${t.tagColor}`}>
                    {t.tag}
                  </span>
                  <h3 className="font-bold text-slate-900 text-lg mb-2">{t.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-3">{t.body}</p>
                  <p className="text-xs text-slate-500 italic border-t border-slate-100 pt-3">{t.note}</p>
                </Card>
              ))}
            </div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-8 rounded-xl bg-slate-50 border border-slate-200 px-6 py-5"
            >
              <p className="text-slate-700 leading-relaxed">
                <span className="font-semibold">¿Cómo se decide el tratamiento?</span>{" "}
                En consulta revisamos juntos tu biopsia, tu resonancia magnética multiparamétrica (si la tienes),
                tu PSA y tu historial. Si ya tienes un diagnóstico de otro médico, puedo darte una valoración
                oncológica independiente antes de que tomes una decisión. No hay prisa — salvo en enfermedad
                de muy alto riesgo, tomar 2–4 semanas para decidir bien no cambia el pronóstico.
              </p>
              <div className="mt-4">
                <WASelectorLink mensaje={WA_MSG} motivo="cancer-prostata">
                  <Button className="bg-acero text-white hover:bg-acero/90">
                    Solicitar valoración oncológica
                  </Button>
                </WASelectorLink>
              </div>
            </motion.div>
          </div>
        </section>

        {/* POR QUÉ CIRUGÍA ROBÓTICA */}
        <section className="bg-petroleo text-editorial py-14">
          <div className="mx-auto max-w-6xl px-4">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl font-bold mb-3"
            >
              ¿Por qué elegir la cirugía robótica frente a la cirugía abierta?
            </motion.h2>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="text-slate-300 mb-10 max-w-2xl"
            >
              La prostatectomía robótica ha demostrado resultados oncológicos equivalentes a la
              cirugía abierta, con ventajas significativas en calidad de vida postoperatoria:
            </motion.p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  icon: "🩸",
                  title: "Menor pérdida de sangre",
                  desc: "Las pequeñas incisiones y la precisión robótica reducen el sangrado. Las transfusiones son excepcionales.",
                },
                {
                  icon: "🏥",
                  title: "Estancia hospitalaria reducida",
                  desc: "Alta en 1-2 días en la mayoría de los casos, frente a 3-5 días con cirugía abierta.",
                },
                {
                  icon: "⚡",
                  title: "Recuperación más rápida",
                  desc: "Retorno a actividades cotidianas en 2-3 semanas y completas en 4-6 semanas.",
                },
                {
                  icon: "🔬",
                  title: "Visión 3D magnificada",
                  desc: "El sistema Da Vinci ofrece una visión tridimensional con aumento de 10×, ideal para preservar estructuras delicadas.",
                },
                {
                  icon: "🧠",
                  title: "Preservación de nervios",
                  desc: "Mayor precisión en la disección de los haces neurovasculares, favoreciendo la continencia y la recuperación eréctil.",
                },
                {
                  icon: "✂️",
                  title: "Cicatrices mínimas",
                  desc: "Solo 5-6 pequeñas incisiones de 5-12 mm, comparado con la incisión de 10-15 cm de la cirugía abierta.",
                },
              ].map((v) => (
                <motion.div
                  key={v.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="rounded-2xl bg-white/10 border border-white/20 p-5 hover:bg-white/15 transition"
                >
                  <div className="text-3xl mb-3" aria-hidden="true">{v.icon}</div>
                  <h3 className="font-semibold text-white">{v.title}</h3>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* DR. QUIROZ */}
        <section className="bg-white py-14">
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl font-bold text-slate-900">
                  Atención especializada del Dr. Quiroz
                </h2>
                <p className="mt-4 text-slate-700 leading-relaxed">
                  El <strong>Dr. Alejandro Quiroz Compeán</strong> es urólogo con alta especialidad
                  en <strong>Urología Oncológica</strong> y formación en <strong>Cirugía Robótica</strong>. Realizó su formación
                  oncológica en el <strong>Instituto Nacional de Cancerología (INCan)</strong> y su
                  posgrado en cirugía robótica en el{" "}
                  <strong>Hospital Israelita Albert Einstein, São Paulo, Brasil</strong>.
                </p>
                <p className="mt-4 text-slate-700 leading-relaxed">
                  Cuenta con certificación del{" "}
                  <strong>Consejo Nacional Mexicano de Urología (CONAMEU)</strong> y ejerce en León
                  con enfoque en diagnóstico precoz, tratamiento personalizado y acompañamiento
                  humano durante todo el proceso.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <WASelectorLink mensaje={WA_MSG} motivo="cancer-prostata">
                    <Button className="bg-teal-700 text-white hover:bg-teal-800">
                      Agendar consulta
                    </Button>
                  </WASelectorLink>
                  <Link href="/sobre-mi">
                    <Button className="bg-slate-100 text-slate-800 hover:bg-slate-200">
                      Ver perfil completo
                    </Button>
                  </Link>
                </div>
              </motion.div>

              <Card className="bg-slate-50 shadow-lg">
                <Image
                  src="/foto-dr-alejandro.jpg"
                  alt="Dr. Alejandro Quiroz Compeán — urólogo oncólogo especialista en cáncer de próstata y cirugía robótica en León, Guanajuato"
                  width={480}
                  height={480}
                  className="rounded-xl w-full h-auto object-cover mb-5"
                />
                <h3 className="text-xl font-semibold text-slate-800 mb-4">
                  Formación y certificaciones
                </h3>
                <ul className="space-y-3 text-slate-700 text-sm leading-relaxed">
                  <li>
                    <strong>Especialidad en Urología:</strong> INCMNSZ — UNAM (Cédula 12465195)
                  </li>
                  <li>
                    <strong>Alta Especialidad en Urología Oncológica:</strong> Instituto Nacional de
                    Cancerología (INCan), CDMX
                  </li>
                  <li>
                    <strong>Posgrado en Cirugía Robótica:</strong> Hospital Israelita Albert
                    Einstein, São Paulo, Brasil
                  </li>
                  <li>
                    <strong>Certificado:</strong> Consejo Nacional Mexicano de Urología (CONAMEU)
                  </li>
                  <li>
                    <strong>Consultorios:</strong> Hospital Ángeles León (Cons. 615, Torre II) ·
                    Hospital Christus Muguerza Altagracia
                  </li>
                </ul>
                <div className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-500">
                  C.P. 8860892 · C.E. 12465195 · Certificado CONAMEU
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* PET-PSMA */}
        <section id="pet-psma" className="bg-white py-14">
          <div className="mx-auto max-w-6xl px-4">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl font-bold mb-3"
            >
              Estadificación de precisión con PET-PSMA
            </motion.h2>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="max-w-3xl"
            >
              <p className="mt-4 text-slate-700 leading-relaxed">
                Antes de decidir un tratamiento, es fundamental saber con exactitud{" "}
                <strong>dónde está el cáncer y hasta dónde llega</strong>. El{" "}
                <strong>PET-PSMA</strong> es hoy uno de los estudios de imagen más precisos para
                estadificar el cáncer de próstata: detecta enfermedad en ganglios y hueso
                que la tomografía y el gammagrama óseo convencionales pueden pasar por
                alto.
              </p>
              <p className="mt-3 text-slate-700 leading-relaxed">
                Las guías internacionales (NCCN, EAU) lo recomiendan en{" "}
                <strong>cáncer de riesgo alto</strong> y en{" "}
                <strong>recurrencia bioquímica</strong> (PSA en ascenso tras tratamiento).
                <strong>Nosotros no realizamos el estudio:</strong> se hace en unidades de medicina
                nuclear. El Dr. Quiroz lo solicita cuando está indicado, interpreta los resultados
                y norma el manejo, para evitar tanto tratamientos insuficientes como cirugías
                innecesarias.
              </p>
              <div className="mt-6">
                <Link href="/pet-psma-leon">
                  <Button className="bg-teal-700 text-white hover:bg-teal-800">
                    Conocer más sobre el PET-PSMA
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-slate-50 py-14">
          <div className="mx-auto max-w-6xl px-4">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl font-bold mb-8"
            >
              Preguntas frecuentes sobre el cáncer de próstata
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-5">
              <FAQItem
                q="¿A qué edad debo empezar a hacerme la prueba de antígeno prostático (PSA)?"
                highlight
              >
                Se recomienda iniciar la detección con PSA a partir de los{" "}
                <strong>50 años</strong> en hombres de riesgo promedio. Si tienes antecedentes
                familiares de primer grado o eres de ascendencia africana, se recomienda
                desde los <strong>40-45 años</strong>. Consulta con el Dr. Quiroz para una
                evaluación personalizada.
              </FAQItem>

              <FAQItem q="¿Qué significa tener el antígeno prostático (PSA) elevado?">
                Un antígeno prostático elevado <strong>no siempre indica cáncer</strong>; puede
                deberse a hiperplasia prostática benigna (HBP), prostatitis o infección. Por eso
                el primer paso es <strong>repetir el análisis</strong> para confirmar la
                elevación. Si
                persiste elevado, se complementa con tacto rectal y resonancia magnética
                multiparamétrica, que ayudan a decidir si es necesaria una biopsia de próstata.
              </FAQItem>

              <FAQItem q="¿El cáncer de próstata siempre requiere operación inmediata?">
                No. Los cánceres de <strong>bajo riesgo</strong> pueden manejarse con vigilancia
                activa (seguimiento cercano sin tratamiento inmediato). Los de riesgo intermedio
                o alto se benefician de prostatectomía robótica o radioterapia. El tratamiento
                se individualiza según Gleason, PSA, estadio y estado de salud del paciente.
              </FAQItem>

              <FAQItem q="¿Cuánto tiempo dura la recuperación tras una prostatectomía robótica?">
                La hospitalización es de <strong>1-2 días</strong>. El catéter urinario se retira
                entre 7-14 días. La mayoría retoma actividades ligeras en 2-3 semanas y actividades
                completas en 4-6 semanas. La cirugía robótica implica menos dolor y menor pérdida
                de sangre que la cirugía abierta.
              </FAQItem>

              <FAQItem q="¿La prostatectomía robótica afecta la continencia y la función sexual?">
                La cirugía robótica, con visión 3D de alta definición, permite mayor precisión en la
                preservación de los nervios responsables de la erección y del esfínter urinario. La
                mayoría de los pacientes recupera la{" "}
                <strong>continencia en semanas a meses</strong>. La recuperación de la función
                eréctil depende de la preservación nerviosa, la edad y la salud preoperatoria.
              </FAQItem>

              <FAQItem q="¿Qué es el PET-PSMA y quién lo realiza?">
                Es uno de los estudios de imagen <strong>más precisos</strong> para conocer la
                extensión del cáncer de próstata: detecta metástasis que la tomografía y
                el gammagrama óseo pueden pasar por alto. Las guías NCCN y EAU lo
                recomiendan en riesgo alto y en recurrencia bioquímica.{" "}
                Se realiza en unidades de medicina nuclear: <strong>nosotros no lo
                realizamos</strong>, lo solicitamos cuando está indicado, interpretamos los
                resultados y normamos el manejo.{" "}
                <Link href="/pet-psma-leon" className="text-teal-700 font-medium hover:underline">
                  Más sobre el PET-PSMA →
                </Link>
              </FAQItem>
              <FAQItem q="¿Puedo curarme del cáncer de próstata?">
                En la mayoría de los casos detectados en etapa localizada, sí: la cirugía robótica
                o la radioterapia tienen intención curativa, y la supervivencia a 5 años{" "}
                <strong>supera el 98%</strong>. En los cánceres de bajo riesgo, la vigilancia
                activa evita tratamientos innecesarios y permite tratar a tiempo si la enfermedad
                avanza. La clave es la detección temprana mediante PSA y una evaluación urológica
                oportuna.
              </FAQItem>

              <FAQItem q="¿Qué síntomas da el cáncer de próstata en etapa 1 (inicial)?">
                En etapa inicial (localizada), el cáncer de próstata{" "}
                <strong>habitualmente no produce síntomas</strong>. Precisamente por eso la
                detección con PSA es tan importante: permite encontrarlo cuando aún no da
                molestias, que es cuando las probabilidades de curación son más altas
                (supervivencia a 5 años <strong>superior al 98%</strong> en enfermedad
                localizada). Cuando hay síntomas urinarios en esta etapa, suelen deberse al
                crecimiento benigno de la próstata, no al cáncer.
              </FAQItem>

              <FAQItem q="¿El cáncer de próstata es hereditario?">
                La mayoría de los casos son esporádicos, pero un <strong>5-10% tiene
                componente hereditario</strong>. Tener padre o hermano con cáncer de próstata
                duplica el riesgo, y las mutaciones en <strong>BRCA1/BRCA2</strong> o el
                síndrome de Lynch se asocian con formas más agresivas. Si tienes antecedentes
                familiares, la detección con PSA debe iniciar desde los{" "}
                <strong>40-45 años</strong>.
              </FAQItem>

              <FAQItem q="¿La biopsia de próstata es dolorosa?">
                Se realiza con <strong>sedación a cargo de un anestesiólogo</strong>, así que
                durante el procedimiento estás cómodo. Dura 15-20 minutos y se guía
                por ultrasonido y, cuando hay resonancia, con fusión cognitiva. Puede
                haber molestias leves posteriores —pequeñas cantidades de sangre en orina o
                semen— que se resuelven en días.
              </FAQItem>

              <FAQItem q="¿Qué pasa si mi biopsia salió negativa pero el antígeno prostático (PSA) sigue elevado?">
                Una biopsia negativa <strong>no descarta el cáncer al 100%</strong>. En ese
                escenario se evalúa con resonancia magnética multiparamétrica (si no se hizo
                antes de la biopsia), biopsia de fusión dirigida a zonas sospechosas y
                seguimiento estrecho del PSA. Lo importante es <strong>no abandonar el
                seguimiento</strong> mientras el PSA permanezca elevado.
              </FAQItem>

              <FAQItem q="¿Qué significa el Gleason (grupo ISUP) de mi biopsia?">
                Es la calificación que da el patólogo según qué tan distintas se ven las células
                del cáncer comparadas con las normales. El Gleason suma los dos patrones más
                frecuentes (por ejemplo, 3+4=7) y hoy se acompaña del <strong>grupo ISUP, del 1
                al 5</strong>: el grupo 1 (Gleason 6) es de bajo grado y crecimiento lento, y a
                menudo candidato a vigilancia activa; los grupos 2 y 3 (Gleason 3+4 y 4+3) son
                intermedios; los grupos 4 y 5 (Gleason 8 a 10) son de alto grado. Se interpreta
                junto con el antígeno prostático, la etapa y cuántas muestras salieron positivas
                para definir el riesgo y el tratamiento.
              </FAQItem>

              <FAQItem q="¿El cáncer de próstata es mortal?">
                El cáncer de próstata <strong>no es una sentencia de muerte</strong>. En
                etapa localizada la supervivencia a 5 años <strong>supera el 98%</strong> y
                la mayoría de los hombres vive una vida plena. Puede ser mortal cuando se
                detecta tarde, ya avanzado o con metástasis — por eso la detección temprana
                con PSA es tan importante: encontrarlo a tiempo cambia por completo el
                pronóstico.
              </FAQItem>

              <FAQItem q="¿La masturbación causa cáncer de próstata?">
                No. <strong>No hay evidencia científica de que la masturbación cause cáncer
                de próstata</strong>; es un mito. De hecho, algunos estudios sugieren que la
                eyaculación frecuente no aumenta el riesgo. Los factores que sí importan son
                la edad, los antecedentes familiares y la genética.
              </FAQItem>

              <FAQItem q="¿Cuánto cuesta una biopsia de próstata y en qué consiste?">
                La biopsia obtiene pequeñas muestras de tejido prostático para confirmar o
                descartar el cáncer. Se guía por ultrasonido y, cuando hay resonancia, se dirigen
                muestras a las zonas sospechosas (fusión cognitiva). Tiene un costo desde
                $18,000 MXN, que incluye sala, servicio de anestesiología, equipo rentado y
                patología.{" "}
                <Link href="/biopsia-de-prostata" className="text-acero font-medium hover:underline">
                  Todo sobre la biopsia de próstata →
                </Link>
              </FAQItem>

              <FAQItem q="¿Los seguros médicos cubren el tratamiento del cáncer de próstata?">
                Muchos seguros de gastos médicos mayores cubren el diagnóstico y el
                tratamiento, incluida la cirugía robótica según la póliza. Atendemos a pacientes de
                cualquier aseguradora, como GNP, AXA, MetLife, Monterrey New York Life y Bupa.
                La consulta se paga en consultorio con factura e informe médico para reembolso;
                en la cirugía llenamos el informe médico y hacemos el trámite con tu aseguradora:
                según tu póliza, puede ser por pago directo (carta pase) o por reembolso, sujeto a
                autorización y a las condiciones de cada póliza. Se te
                entrega una <strong>carta médica detallando la indicación</strong> para el
                trámite.{" "}
                <Link href="/#aseguradoras" className="text-acero font-medium hover:underline">
                  Ver todas las aseguradoras →
                </Link>
              </FAQItem>

              <FAQItem q="¿Cómo comienza el cáncer de próstata?">
                Comienza cuando algunas células de la glándula prostática empiezan a crecer de
                forma desordenada, casi siempre en la parte externa de la próstata. En la
                mayoría de los casos crece lentamente y durante años no produce ninguna
                molestia, porque no presiona la uretra. Por eso suele descubrirse por un
                antígeno prostático elevado o un tacto rectal anormal, y no por síntomas.
              </FAQItem>

              <FAQItem q="¿Cuántos años vive un hombre con cáncer de próstata?">
                Depende sobre todo de la etapa en que se detecta. Cuando el cáncer está
                localizado en la próstata, la supervivencia a 5 años supera el 98% y la mayoría
                de los hombres vive muchos años; muchos cánceres de bajo riesgo nunca llegan a
                poner en peligro la vida. Cuando ya hay metástasis, la supervivencia a 5 años
                ronda un tercio de los pacientes, aunque los tratamientos actuales han
                prolongado de forma importante la vida de muchos de ellos. Cada caso tiene un
                pronóstico distinto que el urólogo oncólogo define con el grado, la etapa y el
                estado de salud del paciente.{" "}
                <Link href="/cancer-prostata-avanzado" className="text-acero font-medium hover:underline">
                  Conoce el cáncer de próstata avanzado y su tratamiento →
                </Link>
              </FAQItem>

              <FAQItem q="¿Cuánto cuesta operarse de cáncer de próstata en León?">
                La prostatectomía radical tiene un costo <strong>desde $300,000 MXN</strong>. El
                monto final depende de la técnica (robótica con el sistema Da Vinci en Hospital
                Ángeles León o laparoscópica), de los días de estancia y de los estudios
                necesarios antes de la cirugía, como la resonancia magnética o el PET-PSMA. En la
                consulta se revisa tu caso y se entrega un presupuesto detallado. Si tienes seguro de
                gastos médicos mayores, muchas pólizas cubren la cirugía y se te entrega la
                carta médica para el trámite.
              </FAQItem>
            </div>
          </div>
        </section>

        {/* SEGUNDA OPINIÓN CROSS-LINK */}
        <section className="bg-editorial border-l-4 border-dorado py-10 px-6 md:px-12 my-12 rounded-r-xl">
          <div className="max-w-3xl">
            <span className="text-dorado-oscuro font-sans font-bold text-sm uppercase tracking-wide">
              ¿Ya tienes este diagnóstico?
            </span>
            <h3 className="font-sans font-bold text-2xl text-petroleo mt-2 mb-3">
              Solicita una segunda opinión especializada
            </h3>
            <p className="font-serif text-gris-profundo mb-6">
              Si ya tienes un diagnóstico de cáncer de próstata y quieres confirmar
              que el tratamiento propuesto es el adecuado para tu caso, una segunda opinión
              con un urólogo oncólogo te ayuda a decidir con mayor tranquilidad.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <WAButton
                mensaje="Hola Dr. Quiroz, tengo un diagnóstico de cáncer de próstata y quisiera solicitar una segunda opinión."
                motivo="cross-link-prostata-segunda-opinion"
                telefono={WA_DR}
                sede="dr-directo"
                variant="primary"
              >
                Solicitar segunda opinión
              </WAButton>
              <Link
                href="/segunda-opinion-oncologica"
                className="inline-flex items-center gap-2 text-acero font-sans font-medium hover:underline"
              >
                Conoce el proceso completo →
              </Link>
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section id="contacto" className="bg-gradient-to-br from-teal-700 to-indigo-800 text-white py-16">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl font-bold"
            >
              ¿Tienes dudas sobre el cáncer de próstata?
            </motion.h2>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="mt-4 text-lg text-slate-200"
            >
              Agenda una consulta con el Dr. Quiroz en León. Evaluación personalizada,
              diagnóstico preciso y acompañamiento en cada etapa del proceso.
            </motion.p>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-8 flex flex-wrap gap-4 justify-center"
            >
              <WASelectorLink mensaje={WA_MSG} motivo="cancer-prostata">
                <Button className="bg-white text-indigo-900 hover:bg-slate-100 text-base px-8 py-3">
                  Agendar por WhatsApp
                </Button>
              </WASelectorLink>
              <Link
                href="/agendar"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/60 text-white font-semibold px-8 py-3 rounded-2xl hover:bg-white/10 transition-colors text-base"
              >
                Agendar cita en línea
              </Link>
            </motion.div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-sm text-slate-300 space-y-1"
            >
              <p>Hospital Ángeles León — Consultorio 615, Torre II · Lun, Mar, Jue</p>
              <p>Hospital Christus Muguerza Altagracia · Mié, Vie</p>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}
