import React, { useState } from 'react';
import { Calendar, DollarSign, CheckCircle, XCircle, Plus, Trash2 } from 'lucide-react';

const PlanilhaRotina = () => {
  const [abaAtiva, setAbaAtiva] = useState('janeiro');
  const [tarefasPersonalizadas, setTarefasPersonalizadas] = useState({});
  const [statusTarefas, setStatusTarefas] = useState({});
  const [financas, setFinancas] = useState({
    receitas: [{ descricao: 'Salário', valor: 0, data: '' }],
    despesas: [{ descricao: '', valor: 0, data: '', categoria: 'Fixo' }]
  });

  const meses = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const diasSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  const rotinaPadrao = {
    'Segunda': [
      { hora: '05:30', atividade: 'Levantar', tipo: 'fixa' },
      { hora: '05:45', atividade: 'Café da manhã', tipo: 'fixa' },
      { hora: '06:00-07:30', atividade: 'Academia', tipo: 'fixa' },
      { hora: '07:30-08:15', atividade: 'Banho', tipo: 'fixa' },
      { hora: '09:00-12:00', atividade: 'Trabalho', tipo: 'fixa' },
      { hora: '12:00-12:30', atividade: 'Almoço', tipo: 'fixa' },
      { hora: '12:30-13:00', atividade: 'Marcar consultas', tipo: 'flexivel' },
      { hora: '13:00-18:00', atividade: 'Trabalho', tipo: 'fixa' },
      { hora: '18:00-19:00', atividade: 'Chegar em casa', tipo: 'fixa' },
      { hora: '19:00-20:00', atividade: 'Banho / Jantar', tipo: 'fixa' },
      { hora: '20:00-21:30', atividade: 'Faculdade', tipo: 'fixa' },
      { hora: '21:30-22:00', atividade: 'Check List da Semana', tipo: 'flexivel' }
    ],
    'Terça': [
      { hora: '05:30', atividade: 'Levantar', tipo: 'fixa' },
      { hora: '05:45', atividade: 'Café da manhã', tipo: 'fixa' },
      { hora: '06:00-07:30', atividade: 'Academia', tipo: 'fixa' },
      { hora: '07:30-08:15', atividade: 'Banho', tipo: 'fixa' },
      { hora: '09:00-12:00', atividade: 'Trabalho', tipo: 'fixa' },
      { hora: '12:00-12:30', atividade: 'Almoço', tipo: 'fixa' },
      { hora: '12:30-13:00', atividade: 'Estudo Espiritismo', tipo: 'flexivel' },
      { hora: '13:00-18:00', atividade: 'Trabalho', tipo: 'fixa' },
      { hora: '18:00-19:00', atividade: 'Curso de Educação Mediúnica', tipo: 'fixa' },
      { hora: '19:00-20:00', atividade: 'Banho / Jantar', tipo: 'fixa' },
      { hora: '20:00', atividade: 'Dormir', tipo: 'fixa' }
    ],
    'Quarta': [
      { hora: '05:30', atividade: 'Levantar', tipo: 'fixa' },
      { hora: '05:45', atividade: 'Café da manhã', tipo: 'fixa' },
      { hora: '06:00-07:30', atividade: 'Academia', tipo: 'fixa' },
      { hora: '07:30-08:15', atividade: 'Banho', tipo: 'fixa' },
      { hora: '09:00-12:00', atividade: 'Trabalho', tipo: 'fixa' },
      { hora: '12:00-12:30', atividade: 'Almoço', tipo: 'fixa' },
      { hora: '12:30-13:00', atividade: 'Estudo - Faculdade', tipo: 'flexivel' },
      { hora: '13:00-18:00', atividade: 'Trabalho', tipo: 'fixa' },
      { hora: '18:00-19:00', atividade: 'Fraternidade GEFA', tipo: 'mensal' },
      { hora: '19:00-20:00', atividade: 'Banho / Jantar', tipo: 'fixa' },
      { hora: '20:00-21:30', atividade: 'Faculdade', tipo: 'fixa' },
      { hora: '21:30-22:00', atividade: 'Metas da semana', tipo: 'flexivel' }
    ],
    'Quinta': [
      { hora: '05:30', atividade: 'Levantar', tipo: 'fixa' },
      { hora: '05:45', atividade: 'Café da manhã', tipo: 'fixa' },
      { hora: '06:00-07:30', atividade: 'Academia', tipo: 'fixa' },
      { hora: '07:30-08:15', atividade: 'Banho', tipo: 'fixa' },
      { hora: '09:00-12:00', atividade: 'Trabalho', tipo: 'fixa' },
      { hora: '12:00-12:30', atividade: 'Almoço', tipo: 'fixa' },
      { hora: '12:30-13:00', atividade: 'Estudo Faculdade', tipo: 'flexivel' },
      { hora: '13:00-18:00', atividade: 'Trabalho', tipo: 'fixa' },
      { hora: '18:00-19:00', atividade: 'Chegar em casa', tipo: 'fixa' },
      { hora: '19:30-23:00', atividade: 'Faculdade', tipo: 'fixa' }
    ],
    'Sexta': [
      { hora: '05:15', atividade: 'Levantar', tipo: 'fixa' },
      { hora: '05:45', atividade: 'Café da manhã', tipo: 'fixa' },
      { hora: '06:00-07:30', atividade: 'Academia', tipo: 'fixa' },
      { hora: '07:30-08:15', atividade: 'Banho', tipo: 'fixa' },
      { hora: '09:00-12:00', atividade: 'Trabalho', tipo: 'fixa' },
      { hora: '12:00-12:30', atividade: 'Almoço', tipo: 'fixa' },
      { hora: '12:30-15:00', atividade: 'Trabalho', tipo: 'fixa' },
      { hora: '14:00', atividade: '💅 Manutenção da Unha', tipo: 'mensal' },
      { hora: '15:00-18:00', atividade: 'Arrumar a casa', tipo: 'flexivel' },
      { hora: '18:00-19:00', atividade: 'Banho / Jantar', tipo: 'fixa' },
      { hora: '19:00', atividade: 'Dormir', tipo: 'fixa' },
      { hora: '21:30-22:00', atividade: 'Compras da Semana', tipo: 'flexivel' }
    ],
    'Sábado': [
      { hora: '07:00', atividade: 'Levantar / Café', tipo: 'fixa' },
      { hora: '07:00-08:00', atividade: 'Ir na tia Rose - Sem Falta', tipo: 'fixa' },
      { hora: '07:30-08:30', atividade: 'Estudar - Faculdade', tipo: 'flexivel' },
      { hora: '08:30-09:30', atividade: 'Arrumar pro trabalho / Hidratar cabelo', tipo: 'fixa' },
      { hora: '10:00-17:00', atividade: 'Trabalho', tipo: 'fixa' },
      { hora: '17:00-18:00', atividade: 'Chegar em casa', tipo: 'fixa' },
      { hora: '18:00-23:00', atividade: 'Lazer / Livre', tipo: 'livre' }
    ],
    'Domingo': [
      { hora: '07:00', atividade: 'Levantar / Café', tipo: 'fixa' },
      { hora: '07:30-08:30', atividade: 'Estudar - Faculdade', tipo: 'flexivel' },
      { hora: '08:30-09:30', atividade: 'Arrumar pro trabalho / Hidratar cabelo', tipo: 'fixa' },
      { hora: '10:00-17:00', atividade: 'Trabalho', tipo: 'fixa' },
      { hora: '17:00-18:00', atividade: 'Chegar em casa', tipo: 'fixa' },
      { hora: '18:00-23:00', atividade: 'Lazer / Livre', tipo: 'livre' }
    ]
  };

  const getDiasDoMes = (mesIndex) => {
    const ano = 2026;
    const primeiroDia = new Date(ano, mesIndex, 1);
    const ultimoDia = new Date(ano, mesIndex + 1, 0);
    const dias = [];
    
    for (let dia = 1; dia <= ultimoDia.getDate(); dia++) {
      const data = new Date(ano, mesIndex, dia);
      const diaSemanaNum = data.getDay();
      const diaSemana = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'][diaSemanaNum];
      dias.push({
        numero: dia,
        diaSemana,
        diaSemanaNum,
        data: `${dia}/${mesIndex + 1}/2026`
      });
    }
    return dias;
  };

  const toggleStatus = (mesIndex, dia, atividade) => {
    const chave = `${mesIndex}-${dia}-${atividade}`;
    setStatusTarefas(prev => ({
      ...prev,
      [chave]: prev[chave] === 'feito' ? 'nao-feito' : prev[chave] === 'nao-feito' ? null : 'feito'
    }));
  };

  const adicionarTarefa = (mesIndex, dia) => {
    const novaTarefa = prompt('Digite a nova tarefa:');
    if (novaTarefa) {
      const chave = `${mesIndex}-${dia}`;
      setTarefasPersonalizadas(prev => ({
        ...prev,
        [chave]: [...(prev[chave] || []), novaTarefa]
      }));
    }
  };

  const adicionarReceita = () => {
    setFinancas(prev => ({
      ...prev,
      receitas: [...prev.receitas, { descricao: '', valor: 0, data: '' }]
    }));
  };

  const adicionarDespesa = () => {
    setFinancas(prev => ({
      ...prev,
      despesas: [...prev.despesas, { descricao: '', valor: 0, data: '', categoria: 'Fixo' }]
    }));
  };

  const atualizarReceita = (index, campo, valor) => {
    setFinancas(prev => ({
      ...prev,
      receitas: prev.receitas.map((r, i) => i === index ? { ...r, [campo]: valor } : r)
    }));
  };

  const atualizarDespesa = (index, campo, valor) => {
    setFinancas(prev => ({
      ...prev,
      despesas: prev.despesas.map((d, i) => i === index ? { ...d, [campo]: valor } : d)
    }));
  };

  const removerReceita = (index) => {
    setFinancas(prev => ({
      ...prev,
      receitas: prev.receitas.filter((_, i) => i !== index)
    }));
  };

  const removerDespesa = (index) => {
    setFinancas(prev => ({
      ...prev,
      despesas: prev.despesas.filter((_, i) => i !== index)
    }));
  };

  const calcularTotal = (lista) => {
    return lista.reduce((acc, item) => acc + (parseFloat(item.valor) || 0), 0);
  };

  const calcularAproveitamento = (mesIndex) => {
    const dias = getDiasDoMes(mesIndex);
    let totalTarefas = 0;
    let tarefasFeitas = 0;

    dias.forEach(({ numero, diaSemana }) => {
      const rotinaDia = rotinaPadrao[diaSemana] || [];
      const tarefasExtras = tarefasPersonalizadas[`${mesIndex}-${numero}`] || [];
      const todasTarefas = [...rotinaDia.map(r => r.atividade), ...tarefasExtras];

      todasTarefas.forEach(atividade => {
        const chave = `${mesIndex}-${numero}-${atividade}`;
        const status = statusTarefas[chave];
        if (status === 'feito' || status === 'nao-feito') {
          totalTarefas++;
          if (status === 'feito') tarefasFeitas++;
        }
      });
    });

    return totalTarefas > 0 ? ((tarefasFeitas / totalTarefas) * 100).toFixed(1) : 0;
  };

  const renderCalendarioMes = (mesIndex) => {
    const dias = getDiasDoMes(mesIndex);
    const primeiroDiaSemana = dias[0].diaSemanaNum;
    const aproveitamento = calcularAproveitamento(mesIndex);
    
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">
            {meses[mesIndex]} 2026
          </h2>
          <div className={`px-6 py-3 rounded-lg border-2 ${
            aproveitamento >= 80 ? 'bg-green-100 border-green-500' :
            aproveitamento >= 60 ? 'bg-yellow-100 border-yellow-500' :
            aproveitamento >= 40 ? 'bg-orange-100 border-orange-500' :
            'bg-red-100 border-red-500'
          }`}>
            <div className="text-sm text-gray-600 font-semibold">Taxa de Aproveitamento</div>
            <div className={`text-3xl font-bold ${
              aproveitamento >= 80 ? 'text-green-700' :
              aproveitamento >= 60 ? 'text-yellow-700' :
              aproveitamento >= 40 ? 'text-orange-700' :
              'text-red-700'
            }`}>
              {aproveitamento}%
            </div>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 mb-2">
          {diasSemana.map(dia => (
            <div key={dia} className="text-center font-bold text-gray-700 p-2 bg-gray-100 rounded">
              {dia}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: primeiroDiaSemana }).map((_, idx) => (
            <div key={`empty-${idx}`} className="p-2"></div>
          ))}
          
          {dias.map(({ numero, diaSemana, data }) => {
            const rotinaDia = rotinaPadrao[diaSemana] || [];
            const tarefasExtras = tarefasPersonalizadas[`${mesIndex}-${numero}`] || [];
            const todasTarefas = [...rotinaDia.map(r => r.atividade), ...tarefasExtras];
            
            return (
              <div 
                key={numero} 
                className="border-2 border-gray-300 rounded-lg p-2 min-h-32 hover:shadow-md transition-shadow bg-white"
              >
                <div className="font-bold text-lg mb-1 text-gray-800">{numero}</div>
                <div className="text-xs text-gray-600 mb-2">{diaSemana.slice(0, 3)}</div>
                
                <div className="space-y-1 max-h-64 overflow-y-auto">
                  {rotinaDia.map((item, idx) => {
                    const chave = `${mesIndex}-${numero}-${item.atividade}`;
                    const status = statusTarefas[chave];
                    
                    return (
                      <div 
                        key={idx}
                        className={`text-xs p-1 rounded cursor-pointer flex items-start gap-1 ${
                          status === 'feito' ? 'bg-green-100 line-through' :
                          status === 'nao-feito' ? 'bg-red-100' :
                          item.tipo === 'mensal' ? 'bg-yellow-100 font-semibold' :
                          item.tipo === 'fixa' ? 'bg-blue-50' :
                          'bg-gray-50'
                        }`}
                        onClick={() => toggleStatus(mesIndex, numero, item.atividade)}
                      >
                        {status === 'feito' && <CheckCircle size={12} className="text-green-600 flex-shrink-0 mt-0.5" />}
                        {status === 'nao-feito' && <XCircle size={12} className="text-red-600 flex-shrink-0 mt-0.5" />}
                        <span className="text-gray-700">{item.hora} - {item.atividade}</span>
                      </div>
                    );
                  })}
                  
                  {tarefasExtras.map((tarefa, idx) => {
                    const chave = `${mesIndex}-${numero}-${tarefa}`;
                    const status = statusTarefas[chave];
                    
                    return (
                      <div 
                        key={`extra-${idx}`}
                        className={`text-xs p-1 rounded cursor-pointer flex items-start gap-1 ${
                          status === 'feito' ? 'bg-green-100 line-through' :
                          status === 'nao-feito' ? 'bg-red-100' :
                          'bg-purple-50'
                        }`}
                        onClick={() => toggleStatus(mesIndex, numero, tarefa)}
                      >
                        {status === 'feito' && <CheckCircle size={12} className="text-green-600 flex-shrink-0 mt-0.5" />}
                        {status === 'nao-feito' && <XCircle size={12} className="text-red-600 flex-shrink-0 mt-0.5" />}
                        <span className="text-purple-700 font-medium">✨ {tarefa}</span>
                      </div>
                    );
                  })}
                </div>

                <button
                  onClick={() => adicionarTarefa(mesIndex, numero)}
                  className="mt-2 text-xs bg-purple-500 text-white px-2 py-1 rounded hover:bg-purple-600 w-full flex items-center justify-center gap-1"
                >
                  <Plus size={12} /> Adicionar
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
            <h3 className="font-bold mb-2">📌 Como usar:</h3>
            <ul className="text-sm space-y-1 text-gray-700">
              <li><strong>Clique na tarefa:</strong> 1º clique = ✅ Feito | 2º clique = ❌ Não feito | 3º clique = Limpar</li>
              <li><strong>Amarelo:</strong> Compromissos mensais (GEFA, Unha)</li>
              <li><strong>Roxo:</strong> Tarefas extras que você adicionou</li>
              <li><strong>Botão Adicionar:</strong> Adicione tarefas específicas para aquele dia</li>
            </ul>
          </div>
          
          <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-4">
            <h3 className="font-bold mb-2">📊 Taxa de Aproveitamento:</h3>
            <ul className="text-sm space-y-1 text-gray-700">
              <li><strong className="text-green-700">80% ou mais:</strong> Excelente! Continue assim! 🎉</li>
              <li><strong className="text-yellow-700">60% a 79%:</strong> Muito bom! Você está no caminho certo! 👍</li>
              <li><strong className="text-orange-700">40% a 59%:</strong> Pode melhorar! Vamos lá! 💪</li>
              <li><strong className="text-red-700">Menos de 40%:</strong> Hora de focar mais nas tarefas! 🎯</li>
            </ul>
          </div>
        </div>
      </div>
    );
  };

  const renderFinancas = () => {
    const totalReceitas = calcularTotal(financas.receitas);
    const totalDespesas = calcularTotal(financas.despesas);
    const saldo = totalReceitas - totalDespesas;

    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center gap-2 mb-6">
          <DollarSign className="text-green-600" size={28} />
          <h2 className="text-3xl font-bold text-gray-800">Controle Financeiro</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4 text-center">
            <div className="text-sm text-gray-600 mb-1">Total Receitas</div>
            <div className="text-2xl font-bold text-green-700">R$ {totalReceitas.toFixed(2)}</div>
          </div>
          <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4 text-center">
            <div className="text-sm text-gray-600 mb-1">Total Despesas</div>
            <div className="text-2xl font-bold text-red-700">R$ {totalDespesas.toFixed(2)}</div>
          </div>
          <div className={`border-2 rounded-lg p-4 text-center ${saldo >= 0 ? 'bg-blue-50 border-blue-300' : 'bg-orange-50 border-orange-300'}`}>
            <div className="text-sm text-gray-600 mb-1">Saldo</div>
            <div className={`text-2xl font-bold ${saldo >= 0 ? 'text-blue-700' : 'text-orange-700'}`}>
              R$ {saldo.toFixed(2)}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-green-700">💰 Receitas</h3>
              <button 
                onClick={adicionarReceita}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 flex items-center gap-2"
              >
                <Plus size={16} /> Adicionar
              </button>
            </div>
            <div className="space-y-3">
              {financas.receitas.map((receita, idx) => (
                <div key={idx} className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="grid grid-cols-12 gap-2">
                    <input
                      type="text"
                      placeholder="Descrição"
                      value={receita.descricao}
                      onChange={(e) => atualizarReceita(idx, 'descricao', e.target.value)}
                      className="col-span-5 p-2 border rounded"
                    />
                    <input
                      type="number"
                      placeholder="Valor"
                      value={receita.valor}
                      onChange={(e) => atualizarReceita(idx, 'valor', e.target.value)}
                      className="col-span-3 p-2 border rounded"
                    />
                    <input
                      type="date"
                      value={receita.data}
                      onChange={(e) => atualizarReceita(idx, 'data', e.target.value)}
                      className="col-span-3 p-2 border rounded"
                    />
                    <button
                      onClick={() => removerReceita(idx)}
                      className="col-span-1 bg-red-500 text-white rounded hover:bg-red-600 flex items-center justify-center"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-red-700">💸 Despesas</h3>
              <button 
                onClick={adicionarDespesa}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 flex items-center gap-2"
              >
                <Plus size={16} /> Adicionar
              </button>
            </div>
            <div className="space-y-3">
              {financas.despesas.map((despesa, idx) => (
                <div key={idx} className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <div className="grid grid-cols-12 gap-2 mb-2">
                    <input
                      type="text"
                      placeholder="Descrição"
                      value={despesa.descricao}
                      onChange={(e) => atualizarDespesa(idx, 'descricao', e.target.value)}
                      className="col-span-5 p-2 border rounded"
                    />
                    <input
                      type="number"
                      placeholder="Valor"
                      value={despesa.valor}
                      onChange={(e) => atualizarDespesa(idx, 'valor', e.target.value)}
                      className="col-span-3 p-2 border rounded"
                    />
                    <input
                      type="date"
                      value={despesa.data}
                      onChange={(e) => atualizarDespesa(idx, 'data', e.target.value)}
                      className="col-span-3 p-2 border rounded"
                    />
                    <button
                      onClick={() => removerDespesa(idx)}
                      className="col-span-1 bg-red-500 text-white rounded hover:bg-red-600 flex items-center justify-center"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <select
                    value={despesa.categoria}
                    onChange={(e) => atualizarDespesa(idx, 'categoria', e.target.value)}
                    className="w-full p-2 border rounded text-sm"
                  >
                    <option>Fixo</option>
                    <option>Variável</option>
                    <option>Alimentação</option>
                    <option>Transporte</option>
                    <option>Saúde</option>
                    <option>Educação</option>
                    <option>Lazer</option>
                    <option>Outros</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            📅 Minha Rotina 2026
          </h1>
          <p className="text-gray-600">Organização Completa - Calendário + Finanças</p>
        </div>

        <div className="flex gap-2 mb-6 flex-wrap justify-center">
          {meses.map((mes, idx) => (
            <button
              key={mes}
              onClick={() => setAbaAtiva(mes.toLowerCase())}
              className={`px-4 py-2 rounded-lg font-semibold transition-all text-sm ${
                abaAtiva === mes.toLowerCase()
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {mes}
            </button>
          ))}
          <button
            onClick={() => setAbaAtiva('financas')}
            className={`px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 ${
              abaAtiva === 'financas'
                ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            <DollarSign size={18} /> Finanças
          </button>
        </div>

        {abaAtiva === 'financas' ? renderFinancas() : renderCalendarioMes(meses.findIndex(m => m.toLowerCase() === abaAtiva))}
      </div>
    </div>
  );
};

export default PlanilhaRotina;