//two cubes sums
function hasTwoCubeSums(n) {
	const pairs = [];
    const max = Math.cbrt(n);
    for (let a = 1; a <= max; a++) {
        const aCubed = a * a * a;
        const remaining = n - aCubed;
        
        if (remaining <= 0) continue;
        
        const b = Math.round(Math.cbrt(remaining));
        const bCubed = b * b * b;
        
        if (aCubed + bCubed === n && a <= b) {
            pairs.push([a, b]);
        }
    }
    
    if (pairs.length < 2) return false;
    
    for (let i = 0; i < pairs.length - 1; i++) {
        for (let j = i + 1; j < pairs.length; j++) {
            const [a, b] = pairs[i];
            const [c, d] = pairs[j];
            const allDistinct = new Set([a, b, c, d]).size === 4;
            
            if (allDistinct) {
                return true;
            }
        }
    }
    
    return false;
}

//IPv4 Parser
function ipv4Parser(ip, mask) {
    const ipOctets = ip.split('.').map(Number);
    const maskOctets = mask.split('.').map(Number);
    
    const networkOctets = ipOctets.map((octet, i) => octet & maskOctets[i]);
    
    const inverseMaskOctets = maskOctets.map(octet => ~octet & 0xFF);
    const hostOctets = ipOctets.map((octet, i) => octet & inverseMaskOctets[i]);
    
    return [networkOctets.join('.'), hostOctets.join('.')];
}

//What century is it?
function whatCentury(year)
{
    let y = parseInt(year);
    let century;
    
    if (y % 100 === 0) {
        century = y / 100;
    } else {
        century = Math.floor(y / 100) + 1;
    }
    
    let lastTwo = century % 100;
    let lastDigit = century % 10;
    
    if (lastTwo >= 11 && lastTwo <= 13) {
        return century + "th";
    } else if (lastDigit === 1) {
        return century + "st";
    } else if (lastDigit === 2) {
        return century + "nd";
    } else if (lastDigit === 3) {
        return century + "rd";
    } else {
        return century + "th";
    }
}

//Find the missing term in an Arithmetic Progression
function findMissing(list) 
{
  let n = list.length;
  let first = list[0];
  let last = list[n-1];
  let d = (last - first) / n;   

  for (let i = 1; i < n; i++) {
    let expected = list[i-1] + d;
    if (list[i] !== expected) {
      return expected;
    }
  }
  return first;
}

//Primes in numbers
function findMissing(list) 
{
  let n = list.length;
  let first = list[0];
  let last = list[n-1];
  let d = (last - first) / n;   

  for (let i = 1; i < n; i++) {
    let expected = list[i-1] + d;
    if (list[i] !== expected) {
      return expected;
    }
  }
  return first;
}

//WeIrD StRiNg CaSe
function toWeirdCase(str){
  return str.split(' ')
              .map(word => 
                   word.split('')
                       .map((char, index) => 
                            index % 2 === 0 ? char.toUpperCase() : char.toLowerCase()
                       )
                       .join('')
              )
              .join(' ');
}

//Mexican Wave
function wave(str) {
    let result = [];
    for (let i = 0; i < str.length; i++) {
        if (str[i] === ' ') continue;
        let waveStr = str.slice(0, i) + str[i].toUpperCase() + str.slice(i + 1);
        result.push(waveStr);
    }
    return result;
}

//Write Number in Expanded Form
function expandedForm(num) {
      let str = num.toString();
    let parts = [];
    for (let i = 0; i < str.length; i++) {
        if (str[i] !== '0') {
            let placeValue = str[i] + '0'.repeat(str.length - i - 1);
            parts.push(placeValue);
        }
    }
    return parts.join(' + ');
}

//Split Strings
function solution(str){
       if (str.length % 2 !== 0) {
        str += '_';
    }
    let pairs = [];
    for (let i = 0; i < str.length; i += 2) {
        pairs.push(str.substring(i, i + 2));
    }
    return pairs;
}

//Lottery Ticket
function bingo(ticket, win){
      let miniWins = 0;
    for (let i = 0; i < ticket.length; i++) {
        let [str, num] = ticket[i];
        for (let j = 0; j < str.length; j++) {
            if (str.charCodeAt(j) === num) {
                miniWins++;
                break; 
            }
        }
    }
    return miniWins >= win ? 'Winner!' : 'Loser!';
}

//Extract the domain name from a URL
function domainName(url){
    let domain = url.replace(/^(https?|ftp):\/\//, ''); 
    domain = domain.replace(/^www\./, '');  
    return domain.split('.')[0];
}

//Find the Nth longest string in an Array
function longest(arr, n) {
    let indexedArr = arr.map((str, index) => ({ str, index }));
    
    indexedArr.sort((a, b) => {
        if (b.str.length !== a.str.length) {
            return b.str.length - a.str.length;
        } else {
            return a.index - b.index;
        }
    });
    
    return indexedArr[n-1].str;
}

//Convert A Hex String To RGB
function hexStringToRGB(hexString) {
    let hex = hexString.slice(1).toUpperCase();
    let r = parseInt(hex.substring(0, 2), 16);
    let g = parseInt(hex.substring(2, 4), 16);
    let b = parseInt(hex.substring(4, 6), 16);
    return { r, g, b };
}

//Circularly Sorted Array
function isCircleSorted( arr ){
      let drops = 0;
    for (let i = 0; i < arr.length-1; i++) {
        if (arr[i] > arr[i+1]) {
            drops++;
        }
    }
    if (drops === 0) return true;
    if (drops === 1) return arr[arr.length-1] <= arr[0];
    return false;
}

//T.T.T.33: Grandfather clock
function howManyTimes(time1, time2) {
    let start = new Date(time1);
    let end = new Date(time2);
    let count = 0;
    let current = new Date(start);
    
    while (current < end) {
        let hours = current.getHours();
        let minutes = current.getMinutes();
        let seconds = current.getSeconds();
        
        if (minutes === 30 && seconds === 0) {
            count++;
        } else if (minutes === 0) {
            let h12 = hours % 12;
            if (h12 === 0) h12 = 12;
            if (seconds < h12) {
                count++;
            }
        }
        
        current.setSeconds(current.getSeconds() + 1);
    }
    
    return count;
}