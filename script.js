const color = 'yellow';
switch (color){
    case 'red':
        console.log('გაჩერდი');
        break;
    case 'yellow':
        console.log('მოემზადე');
        break;
    case 'green':
        console.log('წადი');
        break;
    default:
        console.log('შუქნიშანი არ მუშაობს');  }
const canGo = color === 'green' ? 'კი' : 'არა';
console.log(`გადასვლა შეიძლება: ${canGo}`);