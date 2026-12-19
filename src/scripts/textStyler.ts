export function styleTheText(text: string, isHandwriting: boolean) {
    text = text.replace(/(„.*?“)/g, '<span class="speech">$1</span>');
    text = text.replace(/(“.*?”)/g, '<span class="speech">$1</span>');
    
    text = text.replace(/\[t\](.*?)\[\/t\]/g, '<span class="thought">$1</span>');
    text = text.replace(/\[m\](.*?)\[\/m\]/g, '<span class="mailHeadInfo"><b>$1</b></span>');

    text = text.replace(/\[nho\](.*?)\[\/nho\]/g, '<span class="messageHeadOwn">$1</span>');
    text = text.replace(/\[no\](.*?)\[\/no\]/g, '<br><span class="messageOwn">$1</span>');
    text = text.replace(/\[nhr\](.*?)\[\/nhr\]/g, '<span class="messageHeadReceived">$1</span>');
    text = text.replace(/\[nr\](.*?)\[\/nr\]/g, '<br><span class="messageReceived">$1</span>');

    if (isHandwriting) text = text.replace('…', '<span class="ellipsis">...</span>');

    return text;
}