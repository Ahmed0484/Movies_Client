export default function formatDate(date: string){
    // dateTtime => [date, time]
    return new Date(date).toLocaleDateString('en-CA', {
  timeZone: 'Africa/Cairo'
}).split('T')[0];
}