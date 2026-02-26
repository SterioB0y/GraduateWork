import React, { useState } from 'react';
import axios from 'axios';

const Translator = () => {
  const [text, setText] = useState('');
  const [translatedText, setTranslatedText] = useState('');

  const handleTranslate = async () => {
    const apiKey = 'ВАШ_API_КЛЮЧ';
    const url = 'https://translate.api.cloud.yandex.net/translate/v2/translate';

    const data = {
      folderId: 'ВАШ_FOLDER_ID',
      texts: [text],
      targetLanguageCode: 'en',
    };

    try {
      const response = await axios.post(url, data, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
      });

      setTranslatedText(response.data.translations[0].text);
    } catch (error) {
      console.error('Ошибка при переводе:', error);
    }
  };

  return (
    <div>
      <h1>Переводчик</h1>
      <textarea value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={handleTranslate}>Перевести</button>
      {translatedText && (
        <div>
          <h2>Перевод:</h2>
          <p>{translatedText}</p>
        </div>
      )}
    </div>
  );
};

export default Translator;