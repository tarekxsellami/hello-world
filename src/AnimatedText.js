import { useEffect, useState } from "react";

const phrases = [
  "Hello World",
  "Bonjour le monde",
  "Hola Mundo",
  "Hallo Welt",
  "Ciao Mondo",
  "Olá Mundo",
  "Hallo Wereld",
  "Hej Världen",
  "Hej Verden",
  "Hei Verden",
  "Hei Maailma",
  "Witaj Świecie",
  "Ahoj světe",
  "Привет мир",
  "Привіт світ",
  "مرحبا بالعالم",
  "Merhaba Dünya",
  "Γειά σου Κόσμε",
  "नमस्ते दुनिया",
  "ওহে বিশ্ব",
  "你好，世界",
  "こんにちは世界",
  "안녕하세요 세계",
  "สวัสดีชาวโลก",
  "Hujambo Dunia",
  "Salve Munde",
];

export const AnimatedText = () => {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState(phrases[0]);
  const [isAnimating, setIsAnimating] = useState(false);
  // Generate random characters for morphing effect

  const handleNextPhrase = () => {
    const nextPhrase = phrases[(currentPhraseIndex + 1) % phrases.length];

    if (displayText.length > nextPhrase.length) {
      const diff = displayText.length - nextPhrase.length;
      const padded =
        diff % 2 === 0
          ? " ".repeat(diff / 2) + nextPhrase + " ".repeat(diff / 2)
          : " ".repeat((diff + 1) / 2) +
            nextPhrase +
            " ".repeat((diff - 1) / 2);

      return padded;
    }

    return nextPhrase;
  };


  const getRandomChar = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    return chars[Math.floor(Math.random() * chars.length)];
  };

  const morphToNextPhrase = async () => {
    if (isAnimating) return;

    setIsAnimating(true);

    const paddedPhrase = handleNextPhrase();

    const maxLength = paddedPhrase.length;
    let morphingText = displayText.split("");

    while (morphingText.length < maxLength) {
      morphingText.push(" ");
    }

    for (let iteration = 0; iteration < 20; iteration++) {
      morphingText = morphingText.map((char, index) => {
        const targetChar = paddedPhrase[index] || " ";

        if (char === targetChar) return char;

        return Math.random() < iteration / 20 ? targetChar : getRandomChar();
      });

      setDisplayText(morphingText.join(""));
      await new Promise((resolve) => setTimeout(resolve, 50));
    }

    setDisplayText(paddedPhrase);
    setCurrentPhraseIndex((prev) => (prev + 1) % displayText.length);
    setIsAnimating(false);
  };

  useEffect(() => {
    const interval = setTimeout(morphToNextPhrase, 2000);

    return () => clearTimeout(interval);
  }, [currentPhraseIndex, isAnimating]);

  return (
    <div className="bg-black h-screen flex items-center justify-center">
      <div
        className="font-semibold text-white font-mono tracking-wider text-5xl"
        style={{
          textShadow: "0 4px 20px rgba(0,0,0,0.3)",
          filter: "drop-shadow(0 0 10px rgba(255,255,255,0.2))",
        }}
      >
        {displayText.split("").map((char, index) => (
          <span
            key={index}
            className="inline-block transition-all duration-100"
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </div>
    </div>
  );
};
