// ============================================================
// ARTEMIS VOICE — TEXTOS DE LA PÁGINA DE PRODUCTO
// ============================================================
// Inglés (sin prefijo) y japonés (/ja/), igual que el resto del sitio.
// El precio y los links (Gumroad, video) se configuran arriba de
// src/routes/[[lang=lang]]/artemis-voice/+page.svelte

type Feature = {
	id: string;
	title: string;
	body: string;
	points: string[];
	image: string;
	alt: string;
	badges: string[];
};

type Card = { icon: string; title: string; body: string };
type Row = { label: string; value: string };
type Daw = { name: string; status: string; detail: string };
type Faq = { question: string; answer: string[] };

export type ArtemisCopy = {
	nav: {
		back: string;
		overview: string;
		features: string;
		workflow: string;
		specs: string;
		faq: string;
		buy: string;
	};
	hero: {
		badge: string;
		title: string;
		subtitle: string;
		buy: string;
		demo: string;
		imageAlt: string;
		indicators: { title: string; body: string }[];
	};
	video: {
		title: string;
		body: string;
		play: string;
		soon: string;
		soonDetail: string;
		frameTitle: string;
	};
	featuresTitle: string;
	featuresIntro: string;
	features: Feature[];
	glance: { title: string; cards: Card[] };
	specs: {
		title: string;
		systemCaption: string;
		system: Row[];
		dawCaption: string;
		dawHeaders: { daw: string; status: string; detail: string };
		daws: Daw[];
	};
	faq: { title: string; items: Faq[] };
	final: {
		title: string;
		body: string;
		buy: string;
		facts: string;
		supportLead: string;
		back: string;
		trademark: string;
		copyright: string;
	};
};

const en: ArtemisCopy = {
	nav: {
		back: 'Portfolio',
		overview: 'Overview',
		features: 'Features',
		workflow: 'Workflow',
		specs: 'Specs',
		faq: 'FAQ',
		buy: 'Buy Now — $5'
	},

	hero: {
		badge: 'VST3 MIDI ENGINE · WINDOWS 64-BIT',
		title: 'Write four-voice harmony at the speed of thought.',
		subtitle:
			'Artemis Voice is a voice-leading engine for your DAW. Give it a melody and it writes the other three voices, checks all four for counterpoint errors while you edit, and plays the result through your own instruments.',
		buy: 'Buy Artemis Voice — $5',
		demo: 'Watch demo',
		imageAlt:
			'Artemis Voice in the Edit view: four colored voices in a piano roll, chord symbols above them and a parallel-fifths warning in red.',
		indicators: [
			{
				title: 'Real-time counterpoint',
				body: 'Parallels, hidden fifths and unresolved sevenths flagged as you write.'
			},
			{
				title: '4-voice SATB',
				body: 'Soprano, alto, tenor and bass, each on its own MIDI channel.'
			},
			{
				title: 'Dual-tier harmony',
				body: 'Structural chords, and the linear chords that move inside them.'
			},
			{
				title: 'DAW-native sync',
				body: 'Follows your transport, tempo, meter and loops.'
			}
		]
	},

	video: {
		title: 'See it work',
		body: 'From a captured melody to a finished four-part texture, dragged into the DAW.',
		play: 'Play the demo video',
		soon: 'Demo video coming soon',
		soonDetail: 'Meanwhile, the screens below are the real plugin.',
		frameTitle: 'Artemis Voice demo'
	},

	featuresTitle: 'A harmony partner that knows the rules',
	featuresIntro:
		'Artemis Voice writes like a trained arranger and checks like a strict teacher, and you keep the last word on every note.',

	features: [
		{
			id: 'counterpoint',
			title: 'Real-time voice leading and counterpoint',
			body: 'Artemis listens to soprano, alto, tenor and bass at once. Parallel fifths and octaves, fifths and octaves approached by leap, sevenths that rise and leading tones that fall are marked on the notes the moment they appear, with a label that says exactly what went wrong.',
			points: [
				'Auto-Lead on (S): move one note and Artemis re-voices the free parts around it.',
				'Auto-Lead off: you lead every voice. Artemis reads the chord you formed and flags errors without touching a note.',
				'A faint chord-tone guide shows the nearest chord tones above and below a note that falls outside its chord.'
			],
			image: 'counterpoint.png',
			alt: 'The bass voice in focus, with a parallel fifth between soprano and bass marked in red.',
			badges: ['P5 · Parallel fifths', 'Auto-Lead (S)']
		},
		{
			id: 'harmony',
			title: 'Dual-tier harmony and explicit modulations',
			body: 'Harmony lives on two floors: structural chords that hold a passage together, and linear chords anchored to single melody notes that follow them when you edit.',
			points: [
				'Type a chord the way you would say it, like I, V6/5, V/V, bVI or N6, and pick it from a list filtered for that bar.',
				'Secondary dominants, borrowed chords and augmented sixths are all in the list, in the key of that point.',
				'Artemis never guesses the key. You declare each modulation, and the pivot chord shows its double function (I = IV).'
			],
			image: 'harmony.png',
			alt: 'The chord search box open over the harmony lane, listing V and secondary dominants.',
			badges: ['Pivot · I = IV', 'Type “V65”, press Enter']
		},
		{
			id: 'editing',
			title: 'DAW-grade editing, two views',
			body: 'Switch between the Edit view (piano roll) and the Arrange view (one track per voice) with a single key, or take Artemis to true full screen.',
			points: [
				'Double-click and drag to draw a note to its length. One undo takes it back.',
				'Q quantizes onsets, W quantizes lengths, E joins notes legato.',
				'Every note you write, click or move is heard at once through your own libraries.',
				'Hold R to scrub step by step and hear every voice that sounds at each onset.'
			],
			image: 'arrange-view.png',
			alt: 'The Arrange view: soprano, alto, tenor and bass on four separate tracks under the chord lanes.',
			badges: ['Edit ⇄ Arrange (Tab)', 'R · Step scrub']
		},
		{
			id: 'workflow-settings',
			title: 'Built for your workflow',
			body: 'Make Artemis look and respond the way you work, and it stays that way in every session.',
			points: [
				'Three themes, Dark, Gray and Light, with a brightness control that keeps text and keys readable.',
				'Your own colors for the interface, the editor, the grid and each of the four voices.',
				'Every keyboard shortcut can be remapped, and Space always stays your DAW’s play and stop.'
			],
			image: 'settings.png',
			alt: 'The Settings panel with color presets, a brightness slider and a color picker.',
			badges: ['Dark · Gray · Light', 'Remappable shortcuts']
		}
	],

	glance: {
		title: 'At a glance',
		cards: [
			{
				icon: 'midi',
				title: 'Pure MIDI engine',
				body: 'Drives Kontakt, Opus, SINE or any instrument you already own. Nothing to download.'
			},
			{
				icon: 'drag',
				title: 'Drag and drop to your DAW',
				body: 'All four voices, the harmony only or a single voice, straight onto a track as MIDI.'
			},
			{
				icon: 'license',
				title: 'Perpetual license, no DRM',
				body: 'Pay once. No account, no activation, no subscription.'
			},
			{
				icon: 'sync',
				title: 'Native host sync',
				body: 'Plays in time with your DAW’s transport, tempo, meter and loops.'
			},
			{
				icon: 'channels',
				title: 'Four voices, four channels',
				body: 'Ch 1–4 sends each voice to its own instrument. All Ch 1 keeps them on one.'
			},
			{
				icon: 'chip',
				title: 'Lightweight C++ / JUCE 9',
				body: 'A native VST3 that renders no audio of its own, so it barely touches your CPU.'
			}
		]
	},

	specs: {
		title: 'System requirements and compatibility',
		systemCaption: 'System requirements',
		system: [
			{ label: 'Operating system', value: 'Windows 10 or Windows 11, 64-bit' },
			{ label: 'Plug-in format', value: 'VST3 instrument with MIDI output' },
			{
				label: 'Download',
				value: '.zip with Artemis Voice.vst3, ready to copy into C:\\Program Files\\Common Files\\VST3'
			},
			{ label: 'Sounds', value: 'None included. Use your own virtual instruments' },
			{ label: 'License', value: 'Perpetual, single payment, works offline' },
			{ label: 'Price', value: '$5 USD' }
		],
		dawCaption: 'DAW compatibility',
		dawHeaders: { daw: 'DAW', status: 'Routing', detail: 'How it works' },
		daws: [
			{
				name: 'Nuendo / Cubase',
				status: 'Multichannel (Ch 1–4)',
				detail:
					'Tested. Each voice to its own instrument through MIDI tracks set to Artemis’ output. Capture, sync and drag and drop.'
			},
			{
				name: 'Other VST3 DAWs',
				status: 'Multichannel (Ch 1–4)',
				detail:
					'Compatible with DAWs that support multichannel MIDI routing from a VST3 plug-in, such as Reaper: each voice can play its own instrument.'
			},
			{
				name: 'Ableton Live',
				status: 'One channel (All Ch 1)',
				detail:
					'Live merges a plug-in’s MIDI into a single channel, so playback uses All Ch 1. Drag and drop of all four voices works in full.'
			}
		]
	},

	faq: {
		title: 'Frequently asked questions',
		items: [
			{
				question: 'Does Artemis Voice include built-in sounds?',
				answer: [
					'No. Artemis Voice is a MIDI engine: it writes and plays MIDI, and your own virtual instruments make the sound, whether that is a Kontakt library, Opus, SINE, a piano or anything else that takes MIDI.',
					'A simple preview tone is built in, so you can check a voicing before you route anything.'
				]
			},
			{
				question: 'How does it work with Ableton Live vs. Nuendo/Cubase?',
				answer: [
					'In Nuendo and Cubase, send your melody track to Artemis to capture it, then create MIDI tracks that take Artemis’ output. With Ch 1–4, each voice plays its own instrument.',
					'Ableton Live merges a plug-in’s MIDI into one channel, so use All Ch 1 to play the harmony through one instrument. To give each voice its own instrument, drag single voices, or all four, onto separate MIDI tracks.'
				]
			},
			{
				question: 'Is there online DRM, activation limits, or subscriptions?',
				answer: [
					'No. You pay once, and there is no account, no activation and no online check. Artemis Voice works completely offline.'
				]
			},
			{
				question: 'How do I install Artemis Voice?',
				answer: [
					'Unzip the download and copy Artemis Voice.vst3 into C:\\Program Files\\Common Files\\VST3. There is no installer, and nothing else is added to your system.',
					'Open your DAW and rescan your plug-ins if it does not appear (in Nuendo and Cubase: Studio → VST Plug-in Manager).'
				]
			},
			{
				question: 'Will there be updates / macOS support?',
				answer: [
					'Artemis Voice is in active development, and new versions are announced on this page.',
					'A macOS version is planned but has no date yet. Windows comes first.'
				]
			}
		]
	},

	final: {
		title: 'Bring Artemis Voice into your next session.',
		body: 'Four voices that follow the rules, under your hands, in the DAW you already use.',
		buy: 'Buy Artemis Voice — $5',
		facts: '$5 USD · Instant Download · No DRM',
		supportLead: 'Questions or problems? Write to',
		back: '← Back to portfolio',
		trademark:
			'VST is a trademark of Steinberg Media Technologies GmbH, registered in Europe and other countries.',
		copyright: '© 2026 Augusto Bosco'
	}
};

const ja: ArtemisCopy = {
	nav: {
		back: 'ポートフォリオ',
		overview: '概要',
		features: '機能',
		workflow: 'ワークフロー',
		specs: '仕様',
		faq: 'FAQ',
		buy: '購入 — $5'
	},

	hero: {
		badge: 'VST3 MIDI ENGINE · WINDOWS 64-BIT',
		title: '4声の和声を、思考のスピードで。',
		subtitle:
			'Artemis Voice は、DAW の中で動く声部進行エンジンです。メロディを入力すると残りの3声を書き、編集のたびに4声すべての対位法上の誤りをチェックし、お手持ちの音源で鳴らします。',
		buy: 'Artemis Voice を購入 — $5',
		demo: 'デモを見る',
		imageAlt:
			'Artemis Voice のエディット画面。ピアノロールに色分けされた4声部、その上にコードネーム、赤く表示された連続5度の警告。',
		indicators: [
			{
				title: 'リアルタイム対位法チェック',
				body: '連続・隠伏5度、8度や未解決の7度を、書いたその場で表示。'
			},
			{
				title: '4声 SATB',
				body: 'ソプラノ、アルト、テノール、バス。各声部を個別の MIDI チャンネルへ。'
			},
			{
				title: '2層の和声構造',
				body: '構造的な和音と、その中で動く経過的な和音。'
			},
			{
				title: 'DAW とネイティブ同期',
				body: '再生、テンポ、拍子、ループに追従。'
			}
		]
	},

	video: {
		title: '実際の動作',
		body: 'メロディの取り込みから4声の完成、DAW へのドラッグまで。',
		play: 'デモ動画を再生',
		soon: 'デモ動画は近日公開',
		soonDetail: 'このページの画面はすべて実際のプラグインです。',
		frameTitle: 'Artemis Voice デモ'
	},

	featuresTitle: '和声のルールを知っているパートナー',
	featuresIntro:
		'Artemis Voice は熟練のアレンジャーのように書き、厳しい先生のようにチェックします。そして、すべての音の最終判断はあなたに委ねられます。',

	features: [
		{
			id: 'counterpoint',
			title: 'リアルタイムの声部進行と対位法',
			body: 'ソプラノ、アルト、テノール、バスを同時に監視します。連続5度・8度、跳躍による隠伏5度・8度、上行する7度音、下行する導音は、現れた瞬間に音符の上に表示され、何が問題なのかをラベルで正確に示します。',
			points: [
				'Auto-Lead オン（S）：1音を動かすと、残りの自由な声部を Artemis が配置し直します。',
				'Auto-Lead オフ：すべての声部をあなたが導きます。Artemis は形成された和音を読み取り、音には一切触れずに誤りだけを示します。',
				'和音外の音には、上下に最も近い和音構成音がうっすらとガイド表示されます。'
			],
			image: 'counterpoint.png',
			alt: 'バス声部にフォーカスした画面。ソプラノとバスの連続5度が赤で表示されている。',
			badges: ['P5 · 連続5度', 'Auto-Lead (S)']
		},
		{
			id: 'harmony',
			title: '2層の和声と明示的な転調',
			body: '和声は2つの層で構成されます。パッセージ全体を支える構造的な和音と、メロディの1音に固定され、編集してもその音についていく経過的な和音です。',
			points: [
				'I、V6/5、V/V、bVI、N6 など、普段の呼び方でコードを入力し、その小節に合わせて絞り込まれたリストから選べます。',
				'副属和音、借用和音、増6の和音も、その地点の調で一覧に並びます。',
				'Artemis が調を推測することはありません。転調はあなたが宣言し、ピボット和音は二重の機能（I = IV）で表示されます。'
			],
			image: 'harmony.png',
			alt: '和声レーンの上に開いたコード検索ボックス。V と副属和音が並んでいる。',
			badges: ['ピボット · I = IV', '「V65」と入力して Enter']
		},
		{
			id: 'editing',
			title: 'DAW 品質の編集と2つのビュー',
			body: 'エディットビュー（ピアノロール）とアレンジビュー（声部ごとのトラック）をキーひとつで切り替え。本格的なフルスクリーン表示にも対応しています。',
			points: [
				'ダブルクリックしてそのままドラッグすると、音の長さを描けます。取り消しは1回で済みます。',
				'Q で発音位置、W で長さをクオンタイズ、E でレガートにつなげます。',
				'書いた音、クリックした音、動かした音は、お手持ちの音源ですぐに聴けます。',
				'R を押したままマウスを動かすと、発音点ごとに鳴っているすべての声部を1ステップずつ確認できます。'
			],
			image: 'arrange-view.png',
			alt: 'アレンジビュー。和声レーンの下に、ソプラノ、アルト、テノール、バスが別々のトラックに並んでいる。',
			badges: ['Edit ⇄ Arrange (Tab)', 'R · ステップ再生']
		},
		{
			id: 'workflow-settings',
			title: 'あなたのワークフローに合わせて',
			body: '見た目も操作も、あなたの作業スタイルに。設定はすべてのセッションで保持されます。',
			points: [
				'Dark、Gray、Light の3つのテーマと、文字や鍵盤の読みやすさを保つ明るさ調整。',
				'インターフェース、エディター、グリッド、4つの声部それぞれに好きな色を設定できます。',
				'すべてのショートカットを変更可能。スペースキーは常に DAW の再生／停止のままです。'
			],
			image: 'settings.png',
			alt: 'カラープリセット、明るさスライダー、カラーピッカーのある設定パネル。',
			badges: ['Dark · Gray · Light', 'ショートカット変更可']
		}
	],

	glance: {
		title: 'ひと目でわかる特長',
		cards: [
			{
				icon: 'midi',
				title: '純粋な MIDI エンジン',
				body: 'Kontakt、Opus、SINE など、お手持ちの音源をそのまま鳴らします。追加ダウンロードは不要です。'
			},
			{
				icon: 'drag',
				title: 'DAW へドラッグ＆ドロップ',
				body: '4声すべて、和声のみ、または1声部だけを、MIDI としてトラックへ直接。'
			},
			{
				icon: 'license',
				title: '永続ライセンス、DRM なし',
				body: '支払いは1回だけ。アカウント登録、アクティベーション、サブスクリプションは不要です。'
			},
			{
				icon: 'sync',
				title: 'ホストとネイティブ同期',
				body: 'DAW の再生、テンポ、拍子、ループに合わせて演奏します。'
			},
			{
				icon: 'channels',
				title: '4声部、4チャンネル',
				body: 'Ch 1–4 で各声部を別々の音源へ。All Ch 1 ならすべてを1つの音源で。'
			},
			{
				icon: 'chip',
				title: '軽量な C++ / JUCE 9',
				body: '自身ではオーディオを生成しないネイティブ VST3。CPU 負荷はほとんどありません。'
			}
		]
	},

	specs: {
		title: '動作環境と互換性',
		systemCaption: '動作環境',
		system: [
			{ label: 'OS', value: 'Windows 10 / Windows 11（64ビット）' },
			{ label: 'プラグイン形式', value: 'MIDI 出力付き VST3 インストゥルメント' },
			{
				label: 'ダウンロード',
				value: '.zip（Artemis Voice.vst3 を C:\\Program Files\\Common Files\\VST3 にコピーするだけ）'
			},
			{ label: 'サウンド', value: '内蔵なし。お手持ちのバーチャル音源を使用します' },
			{ label: 'ライセンス', value: '永続、1回払い、オフラインで動作' },
			{ label: '価格', value: '$5 USD' }
		],
		dawCaption: 'DAW 互換性',
		dawHeaders: { daw: 'DAW', status: 'ルーティング', detail: '使い方' },
		daws: [
			{
				name: 'Nuendo / Cubase',
				status: 'マルチチャンネル（Ch 1–4）',
				detail:
					'動作確認済み。Artemis の出力を受ける MIDI トラックで、各声部を別々の音源へ。取り込み、同期、ドラッグ＆ドロップに対応。'
			},
			{
				name: 'その他の VST3 対応 DAW',
				status: 'マルチチャンネル（Ch 1–4）',
				detail:
					'Reaper など、VST3 プラグインのマルチチャンネル MIDI ルーティングに対応した DAW で使用できます。各声部をそれぞれの音源で鳴らせます。'
			},
			{
				name: 'Ableton Live',
				status: '1チャンネル（All Ch 1）',
				detail:
					'Live はプラグインの MIDI を1チャンネルにまとめるため、再生は All Ch 1 を使用します。4声のドラッグ＆ドロップは完全に使えます。'
			}
		]
	},

	faq: {
		title: 'よくある質問',
		items: [
			{
				question: 'Artemis Voice に音源は内蔵されていますか？',
				answer: [
					'いいえ。Artemis Voice は MIDI エンジンです。MIDI を書いて演奏し、音はお手持ちのバーチャル音源（Kontakt のライブラリ、Opus、SINE、ピアノなど MIDI を受けられるもの）が鳴らします。',
					'ルーティングの前にボイシングを確認できるよう、簡易的なプレビュー音は内蔵しています。'
				]
			},
			{
				question: 'Ableton Live と Nuendo / Cubase では使い方が違いますか？',
				answer: [
					'Nuendo と Cubase では、メロディのトラックを Artemis に送って取り込み、Artemis の出力を受ける MIDI トラックを作成します。Ch 1–4 なら各声部がそれぞれの音源で鳴ります。',
					'Ableton Live はプラグインの MIDI を1チャンネルにまとめるため、和声を1つの音源で鳴らすときは All Ch 1 を使います。声部ごとに別の音源を使いたい場合は、1声部ずつ、または4声すべてを別々の MIDI トラックへドラッグしてください。'
				]
			},
			{
				question: 'オンライン認証、インストール台数の制限、サブスクリプションはありますか？',
				answer: [
					'ありません。支払いは1回だけで、アカウント登録、アクティベーション、オンライン認証は一切不要です。Artemis Voice は完全にオフラインで動作します。'
				]
			},
			{
				question: 'Artemis Voice はどうやってインストールしますか？',
				answer: [
					'ダウンロードした .zip を展開し、Artemis Voice.vst3 を C:\\Program Files\\Common Files\\VST3 にコピーしてください。インストーラーはなく、それ以外のファイルがシステムに追加されることもありません。',
					'表示されない場合は、DAW でプラグインを再スキャンしてください（Nuendo / Cubase：スタジオ → VST プラグインマネージャー）。'
				]
			},
			{
				question: 'アップデートや macOS 版の予定はありますか？',
				answer: [
					'Artemis Voice は現在も開発を続けており、新しいバージョンはこのページでお知らせします。',
					'macOS 版は計画中ですが、時期は未定です。まずは Windows 版を優先しています。'
				]
			}
		]
	},

	final: {
		title: '次のセッションに、Artemis Voice を。',
		body: 'ルールを守る4つの声部を、いつもの DAW で、あなたの手で。',
		buy: 'Artemis Voice を購入 — $5',
		facts: '$5 USD · 即時ダウンロード · DRM なし',
		supportLead: 'ご質問・不具合のご連絡はこちら：',
		back: '← ポートフォリオに戻る',
		trademark:
			'VST is a trademark of Steinberg Media Technologies GmbH, registered in Europe and other countries.',
		copyright: '© 2026 Augusto Bosco'
	}
};

export const artemisVoiceTranslations = { en, ja } as const;

export type ArtemisVoiceLanguage = keyof typeof artemisVoiceTranslations;
