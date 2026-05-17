
document.querySelector('#key1').addEventListener('click', () => keypad_input_click('1'));
document.querySelector('#key2').addEventListener('click', () => keypad_input_click('2'));
document.querySelector('#key3').addEventListener('click', () => keypad_input_click('3'));
document.querySelector('#key4').addEventListener('click', () => keypad_input_click('4'));
document.querySelector('#key5').addEventListener('click', () => keypad_input_click('5'));
document.querySelector('#key6').addEventListener('click', () => keypad_input_click('6'));
document.querySelector('#key7').addEventListener('click', () => keypad_input_click('7'));
document.querySelector('#key8').addEventListener('click', () => keypad_input_click('8'));
document.querySelector('#key9').addEventListener('click', () => keypad_input_click('9'));
document.querySelector('#keyStar').addEventListener('click', () => keypad_input_click('*'));
document.querySelector('#key0').addEventListener('click', () => keypad_input_click('0'));
document.querySelector('#keyHash').addEventListener('click', () => keypad_input_click('#'));
document.querySelector('#keyBackspace').addEventListener('click', () => backspace());

const pin_code    = ['1', '2', '3', '4', '#'];
let input_pin_code = [];

const MAX_TRIES = 5;
let current_tries = 1;

const eventLog = [];


update_pin_display()

let fireAlarmIsOn    = false;
let burglarAlarmIsOn = false;

function keypad_input_click(value) {

    if(input_pin_code.length >= 5)
        return;

    if(input_pin_code.length === 4) {
        console.log(current_tries);
        input_pin_code.push(value);


        if (JSON.stringify(input_pin_code) !== JSON.stringify(pin_code)) {
            current_tries += 1;
            document.getElementById('pin-tries-span').innerText = current_tries + ' / 5';

            if(current_tries > MAX_TRIES)
                document.getElementById('pin-tries-span').innerText = 'locked';

        }

        else  {
            current_tries = 1;
            document.getElementById('pin-tries-span').innerText = current_tries + ' / 5';
        }
    }

    else
        input_pin_code.push(value);

    update_pin_display();
}

function backspace() {

    if(current_tries > MAX_TRIES)
        return;

    input_pin_code.pop();
    update_pin_display();
}

function update_pin_display() {

    for(let slot_number = 0; slot_number < 5; slot_number++) {
        slot_id = '#slot' + slot_number;
        document.querySelector(slot_id).innerText = input_pin_code[slot_number] || '';
    }

    if(JSON.stringify(input_pin_code) === JSON.stringify(pin_code)) {
        document.querySelector('#statusDisc').classList.remove('red');
        document.querySelector('#statusDisc').classList.add('green');
    }

    else {
        document.querySelector('#statusDisc').classList.remove('green');
        document.querySelector('#statusDisc').classList.add('red');
    }
}


function setBtnActive(selector) {
    document.querySelector(selector).classList.remove('inactive');
    document.querySelector(selector).classList.add('active');
}

function setBtnInactive(selector) {
    document.querySelector(selector).classList.remove('active');
    document.querySelector(selector).classList.add('inactive');
}


function isPinCorrect() {
    return JSON.stringify(input_pin_code) === JSON.stringify(pin_code);
}


function toggleFire() {

    if(!isPinCorrect())
        return;

    if(fireAlarmIsOn) {
        fireAlarmIsOn = false;
        setBtnActive('#fireBtn');
        document.querySelector('#fireBtn').innerText = 'Activate Fire Alarm';
        logEvent('Fire Alarm Dectivated');
    }

    else {
        fireAlarmIsOn = true;
        setBtnInactive('#fireBtn');
        document.querySelector('#fireBtn').innerText = 'Deactivate Fire Alarm';
        logEvent('Fire Alarm Activated');

    }


    if(fireAlarmIsOn && burglarAlarmIsOn) {
        document.querySelector('#bothBtn').innerText = 'Deactivate Both Alarms';
        document.querySelector('#bothBtn').classList.remove('active');
        document.querySelector('#bothBtn').classList.add('inactive');

    }

    if(!fireAlarmIsOn && !burglarAlarmIsOn) {
        document.querySelector('#bothBtn').innerText = 'Activate Both Alarms';
        document.querySelector('#bothBtn').classList.remove('inactive');
        document.querySelector('#bothBtn').classList.add('deactivate');
    }


}

function toggleBoth() {

    if(!isPinCorrect())
        return;

    if(document.querySelector('#bothBtn').innerText === 'Activate Both Alarms') {

        if(!fireAlarmIsOn)
            toggleFire();

        if(!burglarAlarmIsOn)
            toggleBurglar();

        setBtnInactive('#bothBtn');
        document.querySelector('#bothBtn').innerText = 'Deactivate Both Alarms';

    }

    else if(document.querySelector('#bothBtn').innerText === 'Deactivate Both Alarms') {

        if(fireAlarmIsOn)
            toggleFire();

        if(burglarAlarmIsOn)
            toggleBurglar();

        setBtnActive('#bothBtn');
        document.querySelector('#bothBtn').innerText = 'Activate Both Alarms';
    }
}

function toggleBurglar() {

    if(!isPinCorrect())
        return;

    if(burglarAlarmIsOn) {
        burglarAlarmIsOn = false;
        setBtnActive('#burglarBtn');
        document.querySelector('#burglarBtn').innerText = 'Activate Burglar Alarm';
        logEvent('Burglar Alarm Deactivated');

    }

    else {
        burglarAlarmIsOn = true;
        setBtnInactive('#burglarBtn');
        document.querySelector('#burglarBtn').innerText = 'Deactivate Burglar Alarm';
        logEvent('Burglar Alarm Activated');
    }

    if(fireAlarmIsOn && burglarAlarmIsOn) {
        document.querySelector('#bothBtn').innerText = 'Deactivate Both Alarms';
        document.querySelector('#bothBtn').classList.remove('active');
        document.querySelector('#bothBtn').classList.add('inactive');
    }

    if(!fireAlarmIsOn && !burglarAlarmIsOn) {
        document.querySelector('#bothBtn').innerText = 'Activate Both Alarms';
        document.querySelector('#bothBtn').classList.remove('inactive');
        document.querySelector('#bothBtn').classList.add('deactivate');
    }
}

document.querySelector("#fireBtn").addEventListener('click', updateStatus);
document.querySelector("#burglarBtn").addEventListener('click', updateStatus)
document.querySelector("#bothBtn").addEventListener('click', updateStatus)


function updateStatus() {

    let current_status = '';

    if(fireAlarmIsOn && burglarAlarmIsOn) {
        current_status = 'fire alarm & burglar alarm';
    }

    else if(fireAlarmIsOn) {
        current_status = 'fire alarm';
    }

    else if(burglarAlarmIsOn) {
        current_status = 'burglar alarm';
    }

    else
        current_status = '-';

    console.log(current_status);

    document.querySelector('#status-span').textContent = current_status;
}


function logEvent(message) {
    const timestamp = new Date().toLocaleTimeString();
    eventLog.push({ time: timestamp, message: message });
    renderLog();
}

function renderLog() {
    const logContainer = document.querySelector('#eventLog');
    logContainer.innerHTML = '';
    eventLog.slice().reverse().forEach(entry => {
        const div = document.createElement('div');
        div.className = 'log-entry';
        div.innerHTML = `<span class="time">[${entry.time}]</span> ${entry.message}`;
        logContainer.appendChild(div);
    });
}
