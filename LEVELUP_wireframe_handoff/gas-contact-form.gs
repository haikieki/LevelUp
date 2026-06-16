/**
 * LEVEL UP お問い合わせフォーム 自動作成 ＋ 通知スクリプト
 *
 * ── 使い方 ──
 * 1. https://script.google.com で新しいプロジェクトを作成し、
 *    このファイルの内容をすべて貼り付けて保存する
 *
 * 2. 上部の関数選択ドロップダウンから「createForm」を選び、
 *    ▶（実行）ボタンをクリックする
 *      → 初回は権限承認のダイアログが出るので「許可」する
 *
 * 3. 実行が終わったら、左側の「実行数」または下部の「実行ログ」を開く
 *      ・「フォーム編集URL」　　… フォームの内容を編集する場合に使う
 *      ・「フォーム回答URL」　　… 通常の回答用URL
 *      ・各カテゴリ名 → 事前入力URL … contact.html の各ボタンの
 *        リンク先にそのまま貼り付ける（お問い合わせ種別が自動選択された
 *        状態でフォームが開く）
 *
 * 4. onFormSubmit トリガーは createForm 実行時に自動で登録されるので、
 *    追加の設定は不要
 *
 * ※ onFormSubmit を「実行」ボタンで直接動かすと
 *    "Cannot read properties of undefined (reading ...)" エラーになりますが、
 *    これは正常です（フォーム送信イベントが無いと e が渡らないため）。
 *    実際にフォームから送信すると自動的に呼び出されます。
 */

var FORM_TITLE = 'LEVEL UP お問い合わせフォーム';

// お問い合わせ種別ごとの送信先メールアドレス
var CATEGORY_MAIL_MAP = {
  '特典・会員券について': 'info@golflevelup.com',
  'スポンサーに関するお問い合わせ': 'info@golflevelup.com',
  'イベント参加に関するお問い合わせ': 'bomkang@me.com',
  '企画・取材のご相談': 'bomkang@me.com'
};

/**
 * フォームを新規作成し、送信時トリガーを登録する。
 * 一度だけ実行すればよい。
 */
function createForm() {
  var form = FormApp.create(FORM_TITLE);
  form.setDescription('LEVEL UPへのお問い合わせはこちらのフォームよりお願いいたします。');

  form.addTextItem().setTitle('お名前').setRequired(true);
  form.addTextItem().setTitle('メールアドレス').setRequired(true);

  var categories = Object.keys(CATEGORY_MAIL_MAP);
  var categoryItem = form.addMultipleChoiceItem();
  categoryItem.setTitle('お問い合わせ種別')
    .setChoiceValues(categories)
    .setRequired(true);

  form.addParagraphTextItem().setTitle('お問い合わせ内容').setRequired(true);

  // フォーム送信時に onFormSubmit を呼び出すトリガーを登録
  ScriptApp.newTrigger('onFormSubmit')
    .forForm(form)
    .onFormSubmit()
    .create();

  Logger.log('フォーム編集URL: ' + form.getEditUrl());
  Logger.log('フォーム回答URL: ' + form.getPublishedUrl());
  Logger.log('── 各カテゴリ事前入力URL ──');

  // 各カテゴリを事前選択した状態のURLを発行（contact.htmlのボタンに使用）
  categories.forEach(function (category) {
    var response = form.createResponse();
    response.withItemResponse(categoryItem.createResponse(category));
    Logger.log(category + ' → ' + response.toPrefilledUrl());
  });
}

/**
 * フォーム送信時に呼び出され、お問い合わせ種別に応じて
 * 担当者へ通知メールを送る。createForm実行時に自動登録される。
 */
function onFormSubmit(e) {
  var itemResponses = e.response.getItemResponses();

  var name = '';
  var email = '';
  var category = '';
  var content = '';

  itemResponses.forEach(function (item) {
    var title = item.getItem().getTitle();
    var answer = item.getResponse();
    switch (title) {
      case 'お名前': name = answer; break;
      case 'メールアドレス': email = answer; break;
      case 'お問い合わせ種別': category = answer; break;
      case 'お問い合わせ内容': content = answer; break;
    }
  });

  var to = CATEGORY_MAIL_MAP[category];
  if (!to) {
    console.error('未対応のお問い合わせ種別です: ' + category);
    return;
  }

  var subject = '【LEVEL UP】お問い合わせ（' + category + '）';
  var body =
    'LEVEL UPサイトより、お問い合わせがありました。\n\n' +
    'お名前: ' + name + '\n' +
    'メールアドレス: ' + email + '\n' +
    'お問い合わせ種別: ' + category + '\n' +
    'お問い合わせ内容:\n' + content + '\n';

  MailApp.sendEmail({
    to: to,
    replyTo: email,
    subject: subject,
    body: body
  });
}
