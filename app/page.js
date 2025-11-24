'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [text, setText] = useState('');

  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="24" cy="24" r="22" fill="url(#gradient1)" opacity="0.2"/>
            <path d="M24 8 C28 8, 32 12, 32 16 C32 20, 28 24, 24 24" stroke="url(#gradient2)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
            <path d="M24 24 C20 24, 16 20, 16 16 C16 12, 20 8, 24 8" stroke="url(#gradient2)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
            <path d="M24 24 C24 28, 20 32, 16 32 C12 32, 8 28, 8 24" stroke="url(#gradient3)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
            <path d="M24 24 C24 28, 28 32, 32 32 C36 32, 40 28, 40 24" stroke="url(#gradient3)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
            <path d="M24 24 C24 20, 28 16, 32 16 C36 16, 40 20, 40 24" stroke="url(#gradient4)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
            <path d="M24 24 C24 20, 20 16, 16 16 C12 16, 8 20, 8 24" stroke="url(#gradient4)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
            <circle cx="24" cy="24" r="4" fill="url(#gradient5)"/>
            <text x="24" y="28" textAnchor="middle" fill="#2D5016" fontSize="12" fontWeight="600">光</text>
            <defs>
              <linearGradient id="gradient1" x1="0" y1="0" x2="48" y2="48">
                <stop offset="0%" stopColor="#7CB342"/>
                <stop offset="100%" stopColor="#558B2F"/>
              </linearGradient>
              <linearGradient id="gradient2" x1="16" y1="8" x2="32" y2="24">
                <stop offset="0%" stopColor="#9CCC65"/>
                <stop offset="100%" stopColor="#7CB342"/>
              </linearGradient>
              <linearGradient id="gradient3" x1="8" y1="24" x2="40" y2="32">
                <stop offset="0%" stopColor="#7CB342"/>
                <stop offset="100%" stopColor="#558B2F"/>
              </linearGradient>
              <linearGradient id="gradient4" x1="8" y1="16" x2="40" y2="24">
                <stop offset="0%" stopColor="#AED581"/>
                <stop offset="100%" stopColor="#9CCC65"/>
              </linearGradient>
              <linearGradient id="gradient5" x1="20" y1="20" x2="28" y2="28">
                <stop offset="0%" stopColor="#FFF9C4"/>
                <stop offset="100%" stopColor="#F9A825"/>
              </linearGradient>
            </defs>
          </svg>
          <span className={styles.brandName}>光合作用</span>
        </div>
        <div className={styles.navLinks}>
          <a href="#features">特色</a>
          <a href="#demo">演示</a>
          <a href="#pricing">定价</a>
          <button className={styles.ctaButton}>开始使用</button>
        </div>
      </nav>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            <span className={styles.gradient}>光合作用</span>
            <br />
            <span className={styles.subtitle}>让创意如光合作用般自然生长</span>
          </h1>
          <p className={styles.heroDescription}>
            借助人工智能的力量，将您的想法转化为优美的文字。
            <br />
            如同植物将阳光转化为能量，我们将灵感转化为文字。
          </p>
          <div className={styles.heroButtons}>
            <button className={styles.primaryButton}>立即体验</button>
            <button className={styles.secondaryButton}>了解更多 →</button>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <svg width="500" height="500" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="leafGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C5E1A5"/>
                <stop offset="100%" stopColor="#7CB342"/>
              </linearGradient>
              <linearGradient id="leafGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#AED581"/>
                <stop offset="100%" stopColor="#689F38"/>
              </linearGradient>
              <linearGradient id="leafGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9CCC65"/>
                <stop offset="100%" stopColor="#558B2F"/>
              </linearGradient>
              <radialGradient id="sunGradient">
                <stop offset="0%" stopColor="#FFF59D"/>
                <stop offset="50%" stopColor="#FFEE58"/>
                <stop offset="100%" stopColor="#FDD835"/>
              </radialGradient>
            </defs>

            <circle cx="250" cy="120" r="60" fill="url(#sunGradient)" opacity="0.9">
              <animate attributeName="r" values="60;65;60" dur="3s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0.9;1;0.9" dur="3s" repeatCount="indefinite"/>
            </circle>

            <ellipse cx="200" cy="300" rx="80" ry="120" fill="url(#leafGradient1)" transform="rotate(-30 200 300)">
              <animateTransform attributeName="transform" type="rotate" values="-30 200 300;-25 200 300;-30 200 300" dur="4s" repeatCount="indefinite"/>
            </ellipse>
            <ellipse cx="300" cy="300" rx="80" ry="120" fill="url(#leafGradient2)" transform="rotate(30 300 300)">
              <animateTransform attributeName="transform" type="rotate" values="30 300 300;35 300 300;30 300 300" dur="3.5s" repeatCount="indefinite"/>
            </ellipse>
            <ellipse cx="250" cy="350" rx="70" ry="110" fill="url(#leafGradient3)">
              <animate attributeName="ry" values="110;115;110" dur="4.5s" repeatCount="indefinite"/>
            </ellipse>

            <line x1="250" y1="200" x2="250" y2="450" stroke="#558B2F" strokeWidth="8" strokeLinecap="round"/>

            <circle cx="250" cy="250" r="3" fill="#FFF59D" opacity="0">
              <animate attributeName="cy" values="120;450" dur="2s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0;1;1;0" dur="2s" repeatCount="indefinite"/>
            </circle>
            <circle cx="270" cy="260" r="3" fill="#FFF59D" opacity="0">
              <animate attributeName="cy" values="120;450" dur="2.3s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0;1;1;0" dur="2.3s" repeatCount="indefinite"/>
            </circle>
            <circle cx="230" cy="240" r="3" fill="#FFF59D" opacity="0">
              <animate attributeName="cy" values="120;450" dur="2.7s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0;1;1;0" dur="2.7s" repeatCount="indefinite"/>
            </circle>
          </svg>
        </div>
      </section>

      <section id="features" className={styles.features}>
        <h2 className={styles.sectionTitle}>核心特色</h2>
        <div className={styles.featureGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>智</div>
            <h3>智能写作助手</h3>
            <p>先进的人工智能模型，理解您的意图，生成自然流畅的文字</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>创</div>
            <h3>激发创造力</h3>
            <p>突破写作瓶颈，让创意源源不断，如同光合作用般持续产出</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>速</div>
            <h3>高效便捷</h3>
            <p>实时生成，即时编辑，大幅提升写作效率和质量</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>美</div>
            <h3>优美表达</h3>
            <p>多种写作风格，精准表达，让每一个字都恰到好处</p>
          </div>
        </div>
      </section>

      <section id="demo" className={styles.demo}>
        <h2 className={styles.sectionTitle}>体验写作之美</h2>
        <div className={styles.demoContainer}>
          <div className={styles.editorContainer}>
            <div className={styles.editorHeader}>
              <span>写作区域</span>
              <button className={styles.generateButton}>生成文字 ✨</button>
            </div>
            <textarea
              className={styles.editor}
              placeholder="在此输入您的想法，让人工智能帮您润色..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={12}
            />
          </div>
        </div>
      </section>

      <section id="pricing" className={styles.pricing}>
        <h2 className={styles.sectionTitle}>选择您的方案</h2>
        <div className={styles.pricingGrid}>
          <div className={styles.pricingCard}>
            <h3>萌芽版</h3>
            <div className={styles.price}>免费</div>
            <ul className={styles.featureList}>
              <li>✓ 每日 1000 字额度</li>
              <li>✓ 基础写作模式</li>
              <li>✓ 标准响应速度</li>
            </ul>
            <button className={styles.pricingButton}>开始使用</button>
          </div>
          <div className={`${styles.pricingCard} ${styles.featured}`}>
            <div className={styles.badge}>推荐</div>
            <h3>生长版</h3>
            <div className={styles.price}>¥99<span>/月</span></div>
            <ul className={styles.featureList}>
              <li>✓ 无限字数额度</li>
              <li>✓ 所有写作模式</li>
              <li>✓ 优先响应速度</li>
              <li>✓ 高级编辑工具</li>
            </ul>
            <button className={`${styles.pricingButton} ${styles.primary}`}>立即订阅</button>
          </div>
          <div className={styles.pricingCard}>
            <h3>繁茂版</h3>
            <div className={styles.price}>¥299<span>/月</span></div>
            <ul className={styles.featureList}>
              <li>✓ 生长版所有功能</li>
              <li>✓ 团队协作</li>
              <li>✓ API 访问</li>
              <li>✓ 专属客服</li>
            </ul>
            <button className={styles.pricingButton}>联系我们</button>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerBrand}>
            <svg width="36" height="36" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="22" fill="url(#gradient1)" opacity="0.2"/>
              <path d="M24 8 C28 8, 32 12, 32 16 C32 20, 28 24, 24 24" stroke="url(#gradient2)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              <path d="M24 24 C20 24, 16 20, 16 16 C16 12, 20 8, 24 8" stroke="url(#gradient2)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              <path d="M24 24 C24 28, 20 32, 16 32 C12 32, 8 28, 8 24" stroke="url(#gradient3)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              <path d="M24 24 C24 28, 28 32, 32 32 C36 32, 40 28, 40 24" stroke="url(#gradient3)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              <path d="M24 24 C24 20, 28 16, 32 16 C36 16, 40 20, 40 24" stroke="url(#gradient4)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              <path d="M24 24 C24 20, 20 16, 16 16 C12 16, 8 20, 8 24" stroke="url(#gradient4)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
              <circle cx="24" cy="24" r="4" fill="url(#gradient5)"/>
              <text x="24" y="28" textAnchor="middle" fill="#2D5016" fontSize="12" fontWeight="600">光</text>
              <defs>
                <linearGradient id="gradient1" x1="0" y1="0" x2="48" y2="48">
                  <stop offset="0%" stopColor="#7CB342"/>
                  <stop offset="100%" stopColor="#558B2F"/>
                </linearGradient>
                <linearGradient id="gradient2" x1="16" y1="8" x2="32" y2="24">
                  <stop offset="0%" stopColor="#9CCC65"/>
                  <stop offset="100%" stopColor="#7CB342"/>
                </linearGradient>
                <linearGradient id="gradient3" x1="8" y1="24" x2="40" y2="32">
                  <stop offset="0%" stopColor="#7CB342"/>
                  <stop offset="100%" stopColor="#558B2F"/>
                </linearGradient>
                <linearGradient id="gradient4" x1="8" y1="16" x2="40" y2="24">
                  <stop offset="0%" stopColor="#AED581"/>
                  <stop offset="100%" stopColor="#9CCC65"/>
                </linearGradient>
                <linearGradient id="gradient5" x1="20" y1="20" x2="28" y2="28">
                  <stop offset="0%" stopColor="#FFF9C4"/>
                  <stop offset="100%" stopColor="#F9A825"/>
                </linearGradient>
              </defs>
            </svg>
            <span>光合作用</span>
          </div>
          <div className={styles.footerLinks}>
            <div>
              <h4>产品</h4>
              <a href="#">功能</a>
              <a href="#">定价</a>
              <a href="#">更新日志</a>
            </div>
            <div>
              <h4>支持</h4>
              <a href="#">帮助中心</a>
              <a href="#">联系我们</a>
              <a href="#">反馈</a>
            </div>
            <div>
              <h4>关于</h4>
              <a href="#">公司介绍</a>
              <a href="#">隐私政策</a>
              <a href="#">服务条款</a>
            </div>
          </div>
        </div>
        <div className={styles.copyright}>
          © 2024 光合作用 · 让创意自然生长
        </div>
      </footer>
    </div>
  );
}
