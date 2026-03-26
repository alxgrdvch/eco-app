import { useMemo, useState } from "react";
export default function EcoPyramidConstructor() {

  const roles = {
    detritus: {
      title: "Детрит",
      color: "bg-amber-100 border-amber-300",
      hint: "Мёртвые остатки организмов"
    },
    mineral: {
      title: "Минеральные вещества",
      color: "bg-lime-100 border-lime-300",
      hint: "Продукты разложения, возвращаются в почву"
    },
    producer: {
      title: "Продуценты",
      color: "bg-green-100 border-green-300",
      hint: "Создают органические вещества",
    },
    primary: {
      title: "Консументы I порядка",
      color: "bg-yellow-100 border-yellow-300",
      hint: "Питаются растениями",
    },
    secondary: {
      title: "Консументы II порядка",
      color: "bg-orange-100 border-orange-300",
      hint: "Питаются травоядными",
    },
    tertiary: {
      title: "Консументы III порядка",
      color: "bg-red-100 border-red-300",
      hint: "Крупные хищники",
    },
    apex: {
      title: "Вершина пирамиды",
      color: "bg-purple-100 border-purple-300",
      hint: "Верхние хищники",
    },
    decomposer: {
      title: "Редуценты",
      color: "bg-slate-100 border-slate-300",
      hint: "Разлагают остатки организмов",
    },
  };

  const ecosystems = {
    common: [
      { id: 1, name: "Грибы", role: "decomposer", emoji: "🍄" },
      { id: 2, name: "Бактерии", role: "decomposer", emoji: "🦠" },
      { id: 3, name: "Опавшие листья", role: "detritus", emoji: "🍂" },
      { id: 4, name: "Минеральные вещества", role: "mineral", emoji: "🧪" }
    ],
    forest: [
      { id: 101, name: "Дуб", role: "producer", emoji: "🌳" },
      { id: 102, name: "Ель", role: "producer", emoji: "🌲" },
      { id: 103, name: "Черника", role: "producer", emoji: "🫐" },
      { id: 104, name: "Заяц", role: "primary", emoji: "🐇" },
      { id: 105, name: "Мышь", role: "primary", emoji: "🐭" },
      { id: 106, name: "Гусеница", role: "primary", emoji: "🐛" },
      { id: 107, name: "Дятел", role: "secondary", emoji: "🐦" },
      { id: 108, name: "Лягушка", role: "secondary", emoji: "🐸" },
      { id: 109, name: "Змея", role: "secondary", emoji: "🐍" },
      { id: 110, name: "Лиса", role: "tertiary", emoji: "🦊" },
      { id: 111, name: "Сова", role: "tertiary", emoji: "🦉" },
      { id: 112, name: "Волк", role: "apex", emoji: "🐺" },
      { id: 113, name: "Орёл", role: "apex", emoji: "🦅" }
    ]
  };

  const emptyPyramid = {
    producer: [],
    primary: [],
    secondary: [],
    tertiary: [],
    apex: [],
    decomposer: [],
    detritus: [],
    mineral: [],
  };

  const [selectedRole, setSelectedRole] = useState("all");
  const [ecosystem, setEcosystem] = useState("forest");
  const [mode, setMode] = useState("chain");
  const [chain, setChain] = useState([]);
  const [pyramid, setPyramid] = useState(emptyPyramid);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("Выбери режим и собирай модель экосистемы.");
  const [teacherHint, setTeacherHint] = useState("Подсказки учителя появятся после проверки или ошибки.");

  const organisms = useMemo(() => {
    return [...ecosystems[ecosystem], ...ecosystems.common];
  }, [ecosystem]);

  const filtered = useMemo(() => {
    if (selectedRole === "all") return organisms;
    return organisms.filter((item) => item.role === selectedRole);
  }, [selectedRole, organisms]);

  const resetBoard = () => {
    setChain([]);
    setPyramid(emptyPyramid);
    setScore(0);
  };

  const addToChain = (item) => {
    if (chain.find((x) => x.id === item.id)) {
      setMessage("Этот организм уже есть в цепи питания.");
      setTeacherHint("Ошибка: одно и то же звено не нужно добавлять дважды. Выбери другой организм.");
      return;
    }

    setChain([...chain, item]);
    setScore((prev) => prev + 1);
    setMessage(`Добавлено: ${item.name}. +1 балл`);
    setTeacherHint("Хорошо. Теперь подумай, кто может быть следующим звеном в пищевой цепи.");
  };

  const addToPyramid = (item) => {
    if (pyramid[item.role].find((x) => x.id === item.id)) {
      setMessage("Этот организм уже находится на своём уровне пирамиды.");
      setTeacherHint("Ошибка: организм уже размещён на этом уровне. Попробуй выбрать другую карточку.");
      return;
    }

    setPyramid({
      ...pyramid,
      [item.role]: [...pyramid[item.role], item],
    });
    setScore((prev) => prev + 1);
    setMessage(`Добавлено в уровень: ${roles[item.role].title}. +1 балл`);
    setTeacherHint("Верно. Убедись, что в пирамиде есть нижний уровень с продуцентами и верхние уровни с хищниками.");
  };

  const handleAdd = (item) => {
    if (mode === "chain") addToChain(item);
    else addToPyramid(item);
  };

  const removeFromChain = (id) => {
    setChain(chain.filter((x) => x.id !== id));
  };

  const removeFromPyramid = (role, id) => {
    setPyramid({
      ...pyramid,
      [role]: pyramid[role].filter((x) => x.id !== id),
    });
  };

  const clearAll = () => {
    resetBoard();
    setMessage("Конструктор очищен. Баллы сброшены.");
    setTeacherHint("Начни заново: сначала выбери продуцентов, затем травоядных, потом хищников.");
  };

  const chainCheck = () => {
    if (chain.length < 3) {
      setMessage("Для цепи питания нужно хотя бы 3 звена.");
      setTeacherHint("Минимальная цепь: продуцент → консумент или детрит → редуцент → минеральные вещества.");
      return;
    }

    const rolesChain = chain.map(x => x.role);

    const isDetritusChain =
      rolesChain[0] === "detritus" &&
      rolesChain[1] === "decomposer" &&
      rolesChain.includes("mineral");

    if (isDetritusChain) {
      setScore((prev) => prev + 7);
      setMessage("Отлично! Детритная цепь полностью верная. +7 баллов");
      setTeacherHint("Правильно: детрит → редуценты → минеральные вещества, которые возвращаются в почву.");
      return;
    }

    const hasProducerFirst = chain[0]?.role === "producer";

    if (hasProducerFirst) {
      setScore((prev) => prev + 5);
      setMessage("Цепь питания верная. +5 баллов");
      setTeacherHint("Это пастбищная цепь питания.");
      return;
    }

    setMessage("Проверь цепь питания.");
    setTeacherHint("Подсказка: детритная цепь должна заканчиваться минеральными веществами.");
  };

  const pyramidCheck = () => {
    const ok =
      pyramid.producer.length > 0 &&
      pyramid.primary.length > 0 &&
      (pyramid.secondary.length > 0 || pyramid.tertiary.length > 0 || pyramid.apex.length > 0);

    if (ok) {
      const bonus = pyramid.producer.length >= pyramid.primary.length ? 5 : 3;
      setScore((prev) => prev + bonus);
      setMessage(`Экопирамида собрана удачно. +${bonus} баллов`);
      setTeacherHint("Хорошая работа. В пирамиде есть основание из продуцентов и уровни потребителей выше.");
      return;
    }

    if (pyramid.producer.length === 0) {
      setMessage("Не хватает основания экопирамиды.");
      setTeacherHint("Ошибка: внизу пирамиды должны быть продуценты — растения, деревья, кустарники.");
      return;
    }

    if (pyramid.primary.length === 0) {
      setMessage("Не хватает травоядных организмов.");
      setTeacherHint("После продуцентов обычно идут консументы I порядка — те, кто питается растениями.");
      return;
    }

    setMessage("Добавь больше уровней: продуценты, травоядные и хищники.");
    setTeacherHint("Ошибка: пирамида ещё не завершена. Попробуй добавить один или несколько уровней хищников.");
  };

  const Card = ({ item }) => (
    <button
      onClick={() => handleAdd(item)}
      className="w-full rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="flex items-center gap-3">
        <div className="text-3xl">{item.emoji}</div>
        <div>
          <div className="font-semibold text-slate-800">{item.name}</div>
          <div className="text-sm text-slate-500">{roles[item.role].title}</div>
        </div>
      </div>
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-sky-50 p-6 text-slate-800">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 rounded-3xl bg-white/80 p-6 shadow-lg ring-1 ring-slate-200 backdrop-blur">
          <h1 className="text-3xl font-bold md:text-4xl">Цифровой конструктор экопирамиды и цепи питания</h1>
          <p className="mt-2 max-w-3xl text-slate-600">
            Собирай пищевые цепи и экологические пирамиды из готовых организмов. Подходит для урока биологии,
            проекта или интерактивного задания.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setMode("chain")}
              className={`rounded-2xl px-4 py-2 font-medium shadow-sm transition ${
                mode === "chain"
                  ? "bg-emerald-600 text-white"
                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              Цепь питания
            </button>

            <button
              onClick={() => setMode("pyramid")}
              className={`rounded-2xl px-4 py-2 font-medium shadow-sm transition ${
                mode === "pyramid"
                  ? "bg-sky-600 text-white"
                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              Экопирамида
            </button>

            <div className="rounded-2xl bg-emerald-100 px-4 py-2 font-semibold text-emerald-800 shadow-sm">
              Баллы: {score}
            </div>

            <select
              value={ecosystem}
              onChange={(e) => {
                const next = e.target.value;
                setEcosystem(next);
                setChain([]);
                setPyramid(emptyPyramid);
                setScore(0);
                setMessage(`Выбрана экосистема: ${next === "forest" ? "лесная" : next}`);
                setTeacherHint("Для лесной экосистемы выбирай деревья, мелких травоядных, птиц, хищников и редуцентов.");
              }}
              className="rounded-2xl border border-slate-200 bg-white px-4 py-2 font-medium text-slate-700"
            >
              <option value="forest">Лесная экосистема</option>
            </select>

            <button
              onClick={clearAll}
              className="rounded-2xl bg-slate-900 px-4 py-2 font-medium text-white shadow-sm transition hover:opacity-90"
            >
              Очистить
            </button>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
              {message}
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              <div className="mb-1 font-semibold">Ошибки и подсказки учителя</div>
              {teacherHint}
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[360px,1fr]">
          <div className="rounded-3xl bg-white p-5 shadow-lg ring-1 ring-slate-200">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">Карточки организмов</h2>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
              >
                <option value="all">Все</option>
                <option value="producer">Продуценты</option>
                <option value="primary">Консументы I</option>
                <option value="secondary">Консументы II</option>
                <option value="tertiary">Консументы III</option>
                <option value="apex">Вершина</option>
                <option value="decomposer">Редуценты</option>
              </select>
            </div>

            <div className="grid gap-3">
              {filtered.map((item) => (
                <Card key={item.id} item={item} />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            {mode === "chain" ? (
              <div className="rounded-3xl bg-white p-5 shadow-lg ring-1 ring-slate-200">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold">Собери цепь питания</h2>
                    <p className="text-sm text-slate-500">Нажимай на карточки слева, чтобы добавить звенья.</p>
                  </div>
                  <button
                    onClick={chainCheck}
                    className="rounded-2xl bg-emerald-600 px-4 py-2 font-medium text-white shadow-sm"
                  >
                    Проверить
                  </button>
                </div>

                <div className="rounded-3xl border-2 border-dashed border-emerald-200 bg-emerald-50/50 p-4">
                  {chain.length === 0 ? (
                    <div className="py-8 text-center text-slate-500">Добавь организмы, чтобы построить цепь питания.</div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-3">
                      {chain.map((item, index) => (
                        <div key={item.id} className="contents">
                          <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-slate-200">
                            <span className="text-2xl">{item.emoji}</span>
                            <span className="font-medium">{item.name}</span>
                            <button
                              onClick={() => removeFromChain(item.id)}
                              className="ml-2 rounded-lg bg-slate-100 px-2 py-1 text-xs text-slate-600 hover:bg-slate-200"
                            >
                              ✕
                            </button>
                          </div>
                          {index < chain.length - 1 && <div className="text-2xl text-emerald-600">→</div>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="rounded-3xl bg-white p-5 shadow-lg ring-1 ring-slate-200">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold">Собери экопирамиду</h2>
                    <p className="text-sm text-slate-500">Основание — продуценты, выше — потребители, отдельно — редуценты.</p>
                  </div>
                  <button
                    onClick={pyramidCheck}
                    className="rounded-2xl bg-sky-600 px-4 py-2 font-medium text-white shadow-sm"
                  >
                    Проверить
                  </button>
                </div>

                <div className="space-y-3">
                  {["apex", "tertiary", "secondary", "primary", "producer", "detritus", "decomposer", "mineral"].map((role) => (
                    <div key={role} className={`rounded-3xl border p-4 ${roles[role].color}`}>
                      <div className="mb-2 flex items-center justify-between">
                        <div>
                          <h3 className="font-bold">{roles[role].title}</h3>
                          <p className="text-sm text-slate-600">{roles[role].hint}</p>
                        </div>
                        <div className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-sm">
                          {pyramid[role].length} шт.
                        </div>
                      </div>

                      {pyramid[role].length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-4 text-sm text-slate-500">
                          Добавь сюда подходящих организмов.
                        </div>
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          {pyramid[role].map((item) => (
                            <div key={item.id} className="flex items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-sm">
                              <span className="text-xl">{item.emoji}</span>
                              <span className="font-medium">{item.name}</span>
                              <button
                                onClick={() => removeFromPyramid(role, item.id)}
                                className="ml-1 rounded-lg bg-slate-100 px-2 py-1 text-xs text-slate-600 hover:bg-slate-200"
                              >
                                ✕
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-5">
              <div className="rounded-3xl bg-white p-5 shadow-lg ring-1 ring-slate-200">
                <div className="text-2xl">🌱</div>
                <h3 className="mt-2 font-bold">Основа пирамиды</h3>
                <p className="mt-1 text-sm text-slate-600">Продуценты накапливают больше всего энергии, поэтому их обычно больше остальных.</p>
              </div>

              <div className="rounded-3xl bg-white p-5 shadow-lg ring-1 ring-slate-200">
                <div className="text-2xl">🔗</div>
                <h3 className="mt-2 font-bold">Цепь питания</h3>
                <p className="mt-1 text-sm text-slate-600">Показывает, кто кем питается в экосистеме и как передаётся энергия.</p>
              </div>

              <div className="rounded-3xl bg-white p-5 shadow-lg ring-1 ring-slate-200">
                <div className="text-2xl">♻️</div>
                <h3 className="mt-2 font-bold">Редуценты</h3>
                <p className="mt-1 text-sm text-slate-600">Грибы и бактерии возвращают вещества в почву и замыкают круговорот.</p>
              </div>

              <div className="rounded-3xl bg-white p-5 shadow-lg ring-1 ring-slate-200">
                <div className="text-2xl">🏆</div>
                <h3 className="mt-2 font-bold">Оценивание</h3>
                <p className="mt-1 text-sm text-slate-600">За каждое добавление даётся 1 балл, за правильную проверку — бонусные баллы.</p>
              </div>

              <div className="rounded-3xl bg-white p-5 shadow-lg ring-1 ring-slate-200">
                <div className="text-2xl">🧑‍🏫</div>
                <h3 className="mt-2 font-bold">Учитель помогает</h3>
                <p className="mt-1 text-sm text-slate-600">После ошибки появляются объяснения и подсказки, как исправить модель.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
