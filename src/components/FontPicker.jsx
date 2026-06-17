import { useMemo, useState } from "react";
import { FontProvider } from "../FontContext.jsx";
import Tabs from "./Tabs.jsx";
import FontCard from "./FontCard.jsx";
import "./FontPicker.css";
import tabsData from "../data/tabs.json";
import fontsA from "../data/fonts_a.json";
import fontsB from "../data/fonts_b.json";

export default function FontPicker() {
  const [activeTabId, setActiveTabId] = useState(tabsData[0]?.id ?? null);
  const [selectedFontId, setSelectedFontId] = useState(fontsA.content[0]?.id ?? null);

  const selectedFont = useMemo(
    () => fontsA.content.find((font) => font.id === selectedFontId) ?? fontsA.content[0],
    [selectedFontId]
  );

  const otherFonts = useMemo(
    () => fontsA.content.filter((font) => font.id !== selectedFont?.id),
    [selectedFont]
  );

  const activeTab = tabsData.find((tab) => tab.id === activeTabId) ?? tabsData[0];

  return (
    <FontProvider selectedFontId={selectedFontId} setSelectedFontId={setSelectedFontId}>
      <section className="font-picker" aria-label="Please select one font widget">
        <div className="font-picker__header">
          <h3 className="font-picker__title">Please select one font</h3>
          <Tabs items={tabsData} activeId={activeTabId} onChange={setActiveTabId} />
        </div>

        {activeTab.content_endpoint === "fonts_a" ? (
          <div className="font-picker__panel">
            <div className="font-picker__left">
              {selectedFont ? <FontCard key={selectedFont.id} font={selectedFont} layout="large" /> : null}
            </div>
            <div className="font-picker__right">
              {otherFonts.map((font) => (
                <FontCard key={font.id} font={font} layout="small" />
              ))}
            </div>
          </div>
        ) : (
          <div className="font-picker__buy-view">
            <div className="buy-card__header">
              <span className="buy-card__eyebrow">Premium type packages</span>
              <h4 className="buy-card__title">Buy fonts for your next project</h4>
            </div>
            <p className="font-picker__buy-text">{fontsB.content}</p>
            <ul className="buy-card__features">
              <li>Commercial license included</li>
              <li>Extended language support</li>
              <li>Access to new releases first</li>
            </ul>
            <button type="button" className="buy-card__button">Browse font bundles</button>
          </div>
        )}
      </section>
    </FontProvider>
  );
}
