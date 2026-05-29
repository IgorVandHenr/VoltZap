import { TimeCheckStatus } from '../types';

export function getCommercialHoursStatus(customDate?: Date): TimeCheckStatus {
  const date = customDate || new Date();
  
  // Convert current system time to Brazil/Sao_Paulo if we want to be timezone accurate,
  // but standard local time of the user is perfect because most local visitors hire local electricians!
  const dayOfWeek = date.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const timeInMinutes = hours * 60 + minutes;

  const startMinutes = 8 * 60; // 08:00
  const endMinutesWeekday = 18 * 60; // 18:00
  const endMinutesSaturday = 13 * 60; // 13:00

  const daysPortuguese = [
    'Domingo',
    'Segunda-feira',
    'Terça-feira',
    'Quarta-feira',
    'Quinta-feira',
    'Sexta-feira',
    'Sábado'
  ];

  const currentDayName = daysPortuguese[dayOfWeek];
  const currentTimeString = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;

  let isOpen = false;
  let message = '';
  let secondaryMessage = '';

  if (dayOfWeek >= 1 && dayOfWeek <= 5) {
    // Monday to Friday
    if (timeInMinutes >= startMinutes && timeInMinutes < endMinutesWeekday) {
      isOpen = true;
      message = '● Eletricista de Plantão Agora';
      secondaryMessage = 'Estamos online! Resposta rápida e envio imediato de profissional para emergências.';
    } else {
      isOpen = false;
      message = '● Fora do Horário de Atendimento';
      secondaryMessage = `Atendimento encerrado hoje. Retornaremos na próxima Segunda-feira às 08h00. Preencha o formulário para prioridade amanhã!`;
    }
  } else if (dayOfWeek === 6) {
    // Saturday
    if (timeInMinutes >= startMinutes && timeInMinutes < endMinutesSaturday) {
      isOpen = true;
      message = '● Atendendo Agora';
      secondaryMessage = 'Expediente de Sábado ativo até as 13h00. Solicite seu orçamento ou chame no WhatsApp!';
    } else {
      isOpen = false;
      message = '● Fora do Horário de Atendimento';
      secondaryMessage = `Atendimento de Sábado encerrado. Retornaremos Segunda-feira às 08h00. Você pode preencher o orçamento prévio!`;
    }
  } else {
    // Sunday
    isOpen = false;
    message = '● Fechado Hoje';
    secondaryMessage = 'Aos domingos não trabalhamos. Deixe seu orçamento agendado para Segunda-feira a partir das 08h00.';
  }

  return {
    isOpen,
    currentDay: currentDayName,
    currentTime: currentTimeString,
    message,
    secondaryMessage
  };
}
