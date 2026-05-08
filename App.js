```react
import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  ChevronRight, 
  Beaker, 
  Droplets, 
  Scan,
  Activity,
  BrainCircuit,
  CheckCircle2,
  XCircle,
  ClipboardList
} from 'lucide-react';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('categories'); 
  const [categoryType, setCategoryType] = useState(null);
  const [selectedExam, setSelectedExam] = useState(null);
  
  // Estados do Quiz
  const [quizActive, setQuizActive] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);

  const protocols = {
    barium: {
      title: "Contrastes Baritados",
      subtitle: "Sistema Digestório (Bário)",
      description: "Estudo do trato gastrointestinal.",
      color: "bg-blue-900",
      exams: [
        {
          id: "esofago",
          name: "Esofagografia",
          objetivo: "Avaliar o esôfago isoladamente. Detecta refluxo, estenoses e divertículos.",
          preparo: "Sem jejum rígido. Retirar próteses dentárias.",
          posicionamento: "OAD (35°-40°).",
          rc: "Nível de T5-T6.",
          colimacao: "Deve contemplar todo o trajeto do esôfago, desde a faringe até a cárdia. Referência na pele: Superior no nível do queixo e Inferior no nível do processo xifoide.",
          passo_a_passo: "1. Bário na boca. 2. Instruir deglutição. 3. Registro dinâmico.",
          dica: "A OAD afasta o esôfago da coluna e do coração."
        },
        {
          id: "videodegluto",
          name: "Videodeglutograma",
          objetivo: "Estudo dinâmico da deglutição em tempo real para avaliar disfagia e aspiração.",
          preparo: "Sem preparo específico; levar diferentes consistências de alimentos (líquido, pastoso, sólido).",
          posicionamento: "Sentado ou em pé, rigorosamente em Perfil.",
          rc: "Nível da laringe/faringe.",
          colimacao: "Deve contemplar da cavidade oral até o esôfago superior. Referência na pele: Superior no nível do meato acústico externo (orelha) e Inferior no nível da fúrcula esternal.",
          passo_a_passo: "1. Oferta de contraste em diferentes texturas. 2. Gravação em alta taxa de quadros (fps).",
          dica: "O foco é a proteção de via aérea (verificar se o contraste vai para o pulmão)."
        },
        {
          id: "reed",
          name: "REED (Estômago e Duodeno)",
          objetivo: "Estudo do esôfago distal, estômago e duodeno.",
          preparo: "Jejum absoluto de 8 horas. Proibido fumar.",
          posicionamento: "Inicia-se em pé, seguido de decúbitos variados.",
          rc: "Nível de L1.",
          colimacao: "Deve contemplar o esôfago distal, todo o estômago e a alça duodenal. Referência na pele: Superior no nível dos mamilos e Inferior no nível da crista ilíaca.",
          passo_a_passo: "1. Cristais para gás. 2. Bário denso. 3. Manobras de rolamento.",
          dica: "O duplo contraste permite ver lesões de mucosa pequenas."
        },
        {
          id: "transito",
          name: "Trânsito de Delgado",
          objetivo: "Avaliar anatomia e tempo de trânsito no intestino delgado.",
          preparo: "Jejum de 8h e dieta leve prévia.",
          posicionamento: "Decúbito Dorsal.",
          rc: "Nível da L2/L3.",
          colimacao: "Deve contemplar todo o intestino delgado, do duodeno até a válvula ileocecal. Referência na pele: Superior no processo xifoide e Inferior na sínfise púbica.",
          passo_a_passo: "1. Ingestão de grande volume de bário. 2. Fotos seriadas (15, 30, 60 min).",
          dica: "O exame termina quando o bário atinge o ceco."
        },
        {
          id: "enema",
          name: "Enema Opaco",
          objetivo: "Estudo do intestino grosso (cólon).",
          preparo: "Limpeza intestinal rigorosa.",
          posicionamento: "Posição de Sims (Decúbito lateral).",
          rc: "Nível das Cristas Ilíacas.",
          colimacao: "Deve contemplar todo o intestino grosso, incluindo as flexuras e o reto. Referência na pele: Superior 2 dedos acima do processo xifoide e Inferior na sínfise púbica.",
          passo_a_passo: "1. Introdução da sonda. 2. Enchimento com bário e ar.",
          dica: "As flexuras hepática e esplênica exigem oblíquas para 'desenrolar'."
        }
      ]
    },
    iodine: {
      title: "Contrastes Iodados",
      subtitle: "Sistema Urinário, Reprodutor, Glândulas e Outros",
      description: "Estudos com iodo.",
      color: "bg-indigo-900",
      exams: [
        {
          id: "uiv",
          name: "Urografia Excretora",
          objetivo: "Avaliar função e anatomia renal completa.",
          preparo: "Jejum e nível de Creatinina.",
          posicionamento: "Decúbito Dorsal.",
          rc: "Nível das Cristas Ilíacas.",
          colimacao: "Deve contemplar todo o sistema urinário, incluindo rins, ureteres e bexiga. Referência na pele: Superior no nível do processo xifoide e Inferior no nível da sínfise púbica.",
          passo_a_passo: "1. Foto simples. 2. Injeção. 3. Fotos em tempos.",
          dica: "Sempre realizar a foto pós-miccional."
        },
        {
          id: "ucm",
          name: "Uretrocistografia Miccional",
          objetivo: "Avaliar bexiga e uretra (refluxo, estenoses).",
          preparo: "Higiene íntima e cateterismo estéril.",
          posicionamento: "AP e Oblíquas.",
          rc: "Acima da sínfise púbica.",
          colimacao: "Deve contemplar toda a área da bexiga e uretra. Referência na pele: Superior 2 dedos acima do umbigo e Inferior 4 dedos abaixo da sínfise púbica.",
          passo_a_passo: "1. Enchimento vesical. 2. Registro miccional.",
          dica: "A oblíqua masculina evita sobreposição com o fêmur."
        },
        {
          id: "histero",
          name: "Histerossalpingografia",
          objetivo: "Avaliar permeabilidade das trompas e útero.",
          preparo: "7º ao 10º dia do ciclo. Beta-HCG negativo.",
          posicionamento: "Ginecológico.",
          rc: "2 dedos acima da sínfise púbica.",
          colimacao: "Deve contemplar toda a cavidade uterina e as tubas uterinas até a região pélvica. Referência na pele: Superior no nível do umbigo e Inferior na sínfise púbica.",
          passo_a_passo: "1. Cateterismo cervical. 2. Injeção lenta. 3. Prova de Cotte.",
          dica: "A Prova de Cotte positiva indica permeabilidade das trompas."
        },
        {
          id: "fistulo",
          name: "Fistulografia",
          objetivo: "Delinear o trajeto e a extensão de uma fístula (comunicação anormal entre órgãos ou pele).",
          preparo: "Limpeza local; sem jejum necessário.",
          posicionamento: "Depende da localização da fístula; geralmente AP e Perfil.",
          rc: "No orifício externo da fístula.",
          colimacao: "Deve contemplar todo o trajeto da fístula e os órgãos adjacentes que podem estar conectados. Referência na pele: Centralizado na abertura da fístula com margem de 10cm ao redor.",
          passo_a_passo: "1. Inserção de cateter fino ou cânula no orifício. 2. Injeção lenta de iodo sob fluoroscopia.",
          dica: "Sempre usar marcadores metálicos na pele no local do orifício de entrada."
        },
        {
          id: "artro",
          name: "Artrografia",
          objetivo: "Avaliar estruturas internas das articulações (meniscos, ligamentos).",
          preparo: "Assepsia cirúrgica e termo de consentimento.",
          posicionamento: "Específico para a articulação (Ombro, Joelho ou Quadril).",
          rc: "Direto na fenda articular.",
          colimacao: "Deve contemplar toda a cápsula articular e as extremidades ósseas vizinhas. Referência na pele: Centralizado na linha articular (ex: nível da patela para joelho).",
          passo_a_passo: "1. Punção articular e aspiração de líquido sinovial. 2. Injeção de iodo/ar.",
          dica: "Após injeção, movimentar a articulação para o contraste espalhar."
        },
        {
          id: "mielo",
          name: "Mielografia",
          objetivo: "Estudo do canal medular (espaço subaracnóideo).",
          preparo: "Jejum de 4h. Suspensão de certas medicações conforme orientação médica.",
          posicionamento: "Decúbito lateral com coluna fletida para punção.",
          rc: "Nível da punção (geralmente L3-L4).",
          colimacao: "Deve contemplar o segmento da coluna de interesse (Cervical, Torácica ou Lombar). Referência na pele: Centralizado no nível vertebral da suspeita clínica.",
          passo_a_passo: "1. Punção lombar. 2. Retirada de LCR e injeção de iodo não-iônico. 3. Inclinação da mesa.",
          dica: "Controle rigoroso da cabeceira da mesa para evitar que o iodo atinja o crânio."
        },
        {
          id: "sialo",
          name: "Sialografia",
          objetivo: "Estudo das glândulas salivares.",
          preparo: "Limão para abrir o ducto.",
          posicionamento: "Perfil e Oblíquas.",
          rc: "Sobre a glândula.",
          colimacao: "Deve contemplar toda a glândula salivar e seu ducto. Referência na pele: Área entre o ouvido e o ângulo da mandíbula.",
          passo_a_passo: "1. Cateterismo. 2. Injeção.",
          dica: "Cuidado com bolhas de ar."
        },
        {
          id: "dacrio",
          name: "Dacriocistografia",
          objetivo: "Avaliar vias lacrimais.",
          preparo: "Limpeza ocular.",
          posicionamento: "Frente e Perfil de face.",
          rc: "Base do nariz.",
          colimacao: "Deve contemplar todo o saco lacrimal e ducto nasolacrimal. Referência na pele: Do canto do olho até a narina.",
          passo_a_passo: "1. Cateterização do ponto lacrimal. 2. Injeção de iodo.",
          dica: "Fotos precisam ser muito rápidas após injeção."
        }
      ]
    }
  };

  const quizQuestions = [
    {
      question: "No protocolo de Uretrocistografia Miccional (UCM), o que a colimação deve obrigatoriamente contemplar?",
      options: [
        "Apenas a bexiga cheia de contraste.",
        "Toda a área da bexiga e a uretra.",
        "Rins, ureteres e bexiga.",
        "Apenas o trajeto da uretra distal."
      ],
      correct: 1,
      explanation: "A colimação na UCM deve contemplar toda a área da bexiga e uretra para avaliar possíveis refluxos ou estenoses."
    },
    {
      question: "Qual a referência na pele para a colimação inferior do Trânsito de Delgado?",
      options: [
        "Processo Xifoide.",
        "Crista Ilíaca.",
        "Sínfise Púbica.",
        "Mamilos."
      ],
      correct: 2,
      explanation: "Para garantir que todo o intestino delgado até a válvula ileocecal seja visto, a colimação inferior deve chegar na sínfise púbica."
    },
    {
      question: "No exame de REED, qual a colimação superior baseada na pele?",
      options: [
        "No nível do queixo.",
        "No nível do processo xifoide.",
        "No nível do umbigo.",
        "No nível dos mamilos."
      ],
      correct: 3,
      explanation: "O REED exige visão do esôfago distal e estômago, por isso a colimação superior inicia-se no nível dos mamilos."
    }
  ];

  const handleAnswer = (index) => {
    if (showFeedback) return;
    setSelectedAnswer(index);
    setShowFeedback(true);
    if (index === quizQuestions[currentQuestionIndex].correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setQuizActive(false);
    }
  };

  const resetQuiz = () => {
    setScore(0);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setQuizActive(true);
  };

  if (quizActive) {
    const q = quizQuestions[currentQuestionIndex];
    return (
      <div className="min-h-screen bg-slate-50 p-6 flex flex-col items-center">
        <div className="w-full max-w-xl bg-white rounded-[2.5rem] shadow-2xl p-8 mt-10">
          <div className="flex justify-between items-center mb-8">
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest text-left">Questão {currentQuestionIndex + 1} de {quizQuestions.length}</span>
            <button onClick={() => setQuizActive(false)} className="text-slate-400 hover:text-red-500 font-bold text-xs uppercase text-right">Sair</button>
          </div>
          
          <h2 className="text-2xl font-black text-slate-800 leading-tight mb-8 text-left">{q.question}</h2>
          
          <div className="space-y-4">
            {q.options.map((opt, idx) => (
              <button 
                key={idx}
                onClick={() => handleAnswer(idx)}
                className={`w-full p-5 rounded-2xl border-2 text-left font-bold transition-all flex items-center justify-between
                  ${showFeedback 
                    ? idx === q.correct 
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900' 
                      : idx === selectedAnswer ? 'border-red-500 bg-red-50 text-red-900' : 'border-slate-100 opacity-50'
                    : 'border-slate-100 hover:border-blue-500 hover:bg-blue-50 text-slate-700'}`}
              >
                <span className="flex-1">{opt}</span>
                {showFeedback && idx === q.correct && <CheckCircle2 className="text-emerald-500 shrink-0 ml-2" />}
                {showFeedback && idx === selectedAnswer && idx !== q.correct && <XCircle className="text-red-500 shrink-0 ml-2" />}
              </button>
            ))}
          </div>

          {showFeedback && (
            <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500 text-left">
              <div className="bg-slate-50 p-6 rounded-2xl border-l-4 border-blue-500 mb-6">
                <p className="text-sm font-bold text-slate-600 italic">"{q.explanation}"</p>
              </div>
              <button onClick={nextQuestion} className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-xl flex items-center justify-center gap-2">
                {currentQuestionIndex === quizQuestions.length - 1 ? "Ver Resultado" : "Próxima Pergunta"} <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (currentScreen === 'categories') {
    return (
      <div className="min-h-screen bg-slate-50 p-6 flex flex-col items-center justify-start text-slate-900 font-sans">
        <div className="mb-10 text-center mt-10">
          <div className="bg-red-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Activity className="text-white" size={32} />
          </div>
          <h1 className="text-4xl font-black tracking-tighter uppercase">Manual do Tecnólogo</h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-xs mt-2">Protocolos de Fluoroscopia</p>
        </div>
        
        <div className="w-full max-w-xl grid gap-4">
          <button 
            onClick={() => { setCategoryType('barium'); setCurrentScreen('list'); window.scrollTo(0, 0); }} 
            className="bg-blue-900 text-white p-7 rounded-[2rem] shadow-xl hover:scale-[1.01] transition-all flex items-center justify-between group overflow-hidden relative"
          >
            <div className="text-left relative z-10">
              <h2 className="text-2xl font-black mb-1">Bário</h2>
              <p className="text-blue-300 font-bold uppercase tracking-widest text-[9px]">Sistema Digestório (Bário)</p>
            </div>
            <Beaker size={48} className="opacity-10 absolute -right-2 top-4 transform rotate-12" />
            <ChevronRight className="relative z-10 opacity-50" />
          </button>

          <button 
            onClick={() => { setCategoryType('iodine'); setCurrentScreen('list'); window.scrollTo(0, 0); }} 
            className="bg-indigo-900 text-white p-7 rounded-[2rem] shadow-xl hover:scale-[1.01] transition-all flex items-center justify-between group overflow-hidden relative"
          >
            <div className="text-left relative z-10">
              <h2 className="text-2xl font-black mb-1">Iodo</h2>
              <p className="text-indigo-300 font-bold uppercase tracking-widest text-[9px]">Sistema Urinário, Reprodutor, Glândulas e Outros</p>
            </div>
            <Droplets size={48} className="opacity-10 absolute -right-2 top-4 transform -rotate-12" />
            <ChevronRight className="relative z-10 opacity-50" />
          </button>

          <button onClick={resetQuiz} className="bg-white border-4 border-red-500 text-red-600 p-7 rounded-[2rem] shadow-xl hover:bg-red-50 transition-all flex items-center justify-between group mt-4 overflow-hidden relative">
            <div className="text-left relative z-10">
              <h2 className="text-2xl font-black mb-1 uppercase italic">Quiz Técnico</h2>
              <p className="text-red-400 font-bold uppercase tracking-widest text-[9px]">Testar Conhecimentos e Reforçar Protocolos</p>
            </div>
            <BrainCircuit size={40} className="text-red-500 relative z-10" />
          </button>
        </div>
      </div>
    );
  }

  if (currentScreen === 'list') {
    const data = protocols[categoryType];
    return (
      <div className="min-h-screen bg-slate-50 p-6 text-left">
        <div className="max-w-xl mx-auto">
          <button onClick={() => setCurrentScreen('categories')} className="flex items-center gap-2 text-slate-400 font-black hover:text-red-600 mb-6 transition text-xs uppercase tracking-widest">
            <ArrowLeft size={16} /> Voltar
          </button>
          <div className="flex items-center gap-4 mb-8">
             <div className={`${categoryType === 'barium' ? 'bg-blue-900' : 'bg-indigo-900'} p-3 rounded-2xl text-white`}>
                {categoryType === 'barium' ? <Beaker size={24} /> : <Droplets size={24} />}
             </div>
             <h2 className="text-2xl font-black text-slate-800 leading-tight">{data.subtitle}</h2>
          </div>
          <div className="grid gap-3">
            {data.exams.map(exam => (
              <button key={exam.id} onClick={() => { setSelectedExam(exam); setCurrentScreen('detail'); window.scrollTo(0, 0); }} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 hover:border-red-500 transition-all flex justify-between items-center group">
                <span className="text-lg font-bold text-slate-700">{exam.name}</span>
                <ChevronRight className="text-slate-300 group-hover:text-red-500" size={20} />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (currentScreen === 'detail' && selectedExam) {
    return (
      <div className="min-h-screen bg-white pb-10 font-sans text-left">
        <div className={`${categoryType === 'barium' ? 'bg-blue-950' : 'bg-indigo-950'} p-8 pt-12 text-white`}>
          <div className="max-w-2xl mx-auto">
            <button onClick={() => setCurrentScreen('list')} className="flex items-center gap-2 text-slate-400 font-bold mb-8 hover:text-white transition text-xs uppercase">
              <ArrowLeft size={14} /> LISTA DE EXAMES
            </button>
            <h1 className="text-4xl font-black leading-none uppercase tracking-tighter">{selectedExam.name}</h1>
          </div>
        </div>
        
        <div className="max-w-2xl mx-auto p-6 -mt-4">
          <div className="grid gap-6">
            <div className="bg-red-50 p-6 rounded-3xl border-2 border-red-100 shadow-sm">
              <h3 className="text-red-600 font-black text-[10px] uppercase tracking-widest mb-3 flex items-center gap-2">
                <Scan size={16} /> Colimação e Campo de Estudo
              </h3>
              <div className="space-y-4">
                <p className="text-lg font-bold text-slate-900 leading-tight">
                  {selectedExam.colimacao.split('. ')[0]}.
                </p>
                <div className="bg-white p-4 rounded-xl border border-red-200">
                  <span className="text-[10px] font-black uppercase text-red-400 block mb-1">Guia para Profissional (Pele):</span>
                  <p className="text-base font-black text-red-900 leading-tight">
                    {selectedExam.colimacao.split('. ')[1]}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoCard title="Objetivo Clínico" content={selectedExam.objetivo} />
              <InfoCard title="Preparo" content={selectedExam.preparo} />
              <InfoCard title="Posicionamento" content={selectedExam.posicionamento} />
              <InfoCard title="Raio Central (RC)" content={selectedExam.rc} />
            </div>

            <div className="bg-slate-100 p-6 rounded-3xl">
              <h3 className="text-slate-400 font-black text-[10px] uppercase mb-4 flex items-center gap-2 text-left">
                <ClipboardList size={16} /> Técnica e Workflow
              </h3>
              <p className="text-slate-700 font-bold mb-4 leading-relaxed text-sm md:text-base text-left">{selectedExam.passo_a_passo}</p>
              <div className="bg-white p-5 rounded-xl border border-slate-200 text-left">
                 <h4 className="text-[9px] font-black uppercase text-slate-400 mb-2">Dica Profissional:</h4>
                <p className="text-slate-900 font-black italic">"{selectedExam.dica}"</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

const InfoCard = ({ title, content }) => (
  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 text-left">
    <h4 className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-2">{title}</h4>
    <p className="text-sm font-extrabold text-slate-800 leading-snug">{content}</p>
  </div>
);

export default App;

```
