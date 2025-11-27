let mode = "wash"; // 初期は洗濯診断
let step = 1;
let q1 = "";
let q2 = "";
let q3 = "";
let temp = "";

const questionText = document.getElementById("question-text");
const answerArea = document.getElementById("answer-area");
const resultArea = document.getElementById("result-area");
const resultText = document.getElementById("result-text");
const resultImage = document.getElementById("result-image");
const nextDryBtn = document.getElementById("next-dry");

 showQuestion(); 


function showQuestion() {
    answerArea.innerHTML = "";


    if (mode === "wash") {
        // 洗濯診断
        if (step === 1) {
            questionText.textContent = "このマークはありますか？";
            answerArea.innerHTML = `
                <div style="display:flex; gap:20px; justify-content:center;">
                <img src="img/sentaku_kinshi.jpg" alt="洗濯禁止" style="width:120px;">          
                </div>
                <button onclick="handleAnswer('はい')">はい</button>
                <button onclick="handleAnswer('いいえ')">いいえ</button>`;
        } else if (step === 2) {
            questionText.textContent = "手が描かれているマークですか？";
            answerArea.innerHTML = `
                <div style="display:flex; gap:20px; justify-content:center;">
                    
                <img src=" img/sentaku_handwash.jpg" alt=""手洗い style="width:120px;">
                </div>
                <button onclick="handleAnswer('はい')">はい</button>
                <button onclick="handleAnswer('いいえ')">いいえ</button>`;
        } else if (step === 3) {
            questionText.textContent = "?の部分に示されている線は何本ですか？";
            answerArea.innerHTML = `
　　　　　　　 <div style="display:flex; justify-content:center;">
                <img src=" img/sentaku_strength.jpg" alt=""手洗い強さ style="width:120px;">
                </div>
                <button onclick="handleAnswer('なし')">なし</button>
                <button onclick="handleAnswer('1本')">1本</button>
                <button onclick="handleAnswer('2本')">2本</button>`;
        } else if (step === 4) {
            questionText.textContent = "?の部分に示されている数字を入力してください（例：30）";
            let imgSrc = q3 === "なし" ? "img/sentaku_temp1.jpg" :
                         q3 === "1本" ? "img/sentaku_temp2.jpg" : "img/sentaku_temp3.jpg";
            answerArea.innerHTML = `
                <img src="${imgSrc}" alt="液温" style="width:120px;">
                <br>
                <input type="number" id="tempInput" min="30" max="95">
                <button onclick="handleTemp()">決定</button>`;
        }
    } else if (mode === "dry") {
        // 乾燥診断
        if (step === 1) {
            questionText.textContent = "線の向きはどちらですか？";
            answerArea.innerHTML = `
                <div style="display:flex; gap:20px; justify-content:center;">
                <img src="  img/dry_sun_hang_dry.jpg" alt=""手洗い style="width:120px;">
                <img src="  img/dry_sun_flat_dry.jpg" alt=""手洗い style="width:120px;">
                </div>
                <button onclick="handleAnswer('タテ')">タテ</button>
                <button onclick="handleAnswer('ヨコ')">ヨコ</button>`;
        } else if (step === 2) {
            questionText.textContent = "斜めの線はありますか？";
            if (q1 === "タテ") {
                answerArea.innerHTML = `
                    <div style="display:flex; gap:20px; justify-content:center;">
                    <img src="img/dry_shade_hang_dry.jpg" alt="日陰吊り干し" style="width:120px;">
                    <img src="  img/dry_sun_hang_dry.jpg" alt=""手洗い style="width:120px;">
                    </div>
                    <button onclick="handleAnswer('ある')">ある</button>
                    <button onclick="handleAnswer('ない')">ない</button>`;
            } else {
                answerArea.innerHTML = `
                    <div style="display:flex; gap:20px; justify-content:center;">
                    <img src="  img/dry_shade_flat_dry.jpg" alt=""手洗い style="width:120px;">
                    <img src="  img/dry_sun_flat_dry.jpg" alt=""手洗い style="width:120px;">                        
                    </div>
                    <button onclick="handleAnswer('ある')">ある</button>
                    <button onclick="handleAnswer('ない')">ない</button>`;
            }
        } else if (step === 3) {
            questionText.textContent = "線の数は何本ですか？";
            answerArea.innerHTML = `
                <img src="${q2 === 'ある' ? 'img/dry_select1.jpg' : 'img/dry_select2.jpg'}" alt="線の数" style="width:120px;">
                <br>
                <button onclick="handleAnswer('1本')">1本</button>
                <button onclick="handleAnswer('2本')">2本</button>`;
        }
    } else if (mode === "bleach") {
        // 漂白診断
        if (step === 1) {
            questionText.textContent = "このマークはありますか？";
            answerArea.innerHTML = `
                <img src="img/hyouhaku_kinshi.jpg" alt="漂白禁止" style="width:120px;">
                <br>
                <button onclick="handleAnswer('はい')">はい</button>
                <button onclick="handleAnswer('いいえ')">いいえ</button>`;
        } else if (step === 2) {
            questionText.textContent = "三角の中に斜線はありますか？";
            answerArea.innerHTML = `
                <div style="display:flex; gap:20px; justify-content:center;">
                    <img src="img/hyouhaku_sanso.jpg" alt="酸素系のみ" style="width:120px;">
                    <img src="img/hyouhaku_allok.jpg" alt="漂白剤OK" style="width:120px;">
                </div>
                <button onclick="handleAnswer('ある')">ある</button>
                <button onclick="handleAnswer('ない')">ない</button>`;
        }
    }

    // タンブル乾燥診断
    else if (mode === "tumble") {
        if (step === 1) {
            questionText.textContent = "このマークはありますか？";
            answerArea.innerHTML = `
                <img src="img/do_not_tumble_dry.jpg" alt="タンブル乾燥禁止" style="max-width:150px;"><br>
                <button onclick="handleAnswer('はい')">はい</button>
                <button onclick="handleAnswer('いいえ')">いいえ</button>`;
        } else if (step === 2) {
            questionText.textContent = "中心の点は何個ありますか？";
            answerArea.innerHTML = `
                <img src="img/tumble_dry_low.jpg" alt="タンブル乾燥（弱）OK" style="max-width:150px;">
                <img src="img/tumble_dry_normal.jpg" alt="タンブル乾燥OK" style="max-width:150px;"><br>
                <button onclick="handleAnswer('1個')">1個</button>
                <button onclick="handleAnswer('2個')">2個</button>`;
        }
    }


else if (mode === "iron") {
    if (step === 1) {
        questionText.textContent = "このマークはありますか？";
        answerArea.innerHTML = `
            <img src=" img/do_not_iron.jpg" alt="タンブル乾燥禁止" style="max-width:150px;"><br>
            <button onclick="handleAnswer('はい')">はい</button>
            <button onclick="handleAnswer('いいえ')">いいえ</button>`;
    } else if (step === 2) {
        questionText.textContent = "中心の点は何個ありますか？";
        answerArea.innerHTML = `
            <img src=" img/iron_low.jpg" alt="タンブル乾燥禁止" style="max-width:150px;">
            <img src=" img/iron_medium.jpg" alt="タンブル乾燥禁止" style="max-width:150px;">
            <img src="  img/iron_high.jpg" alt="タンブル乾燥禁止" style="max-width:150px;"><br>
            <button onclick="handleAnswer('1個')">1個</button>
            <button onclick="handleAnswer('2個')">2個</button>
            <button onclick="handleAnswer('3個')">3個</button>`;
    } else if (step === 3) {
        questionText.textContent = "スチーム禁止マークはありますか？";
        answerArea.innerHTML = `
            <img src=" img/iron_low_no_steam.jpg" alt="タンブル乾燥禁止" style="max-width:150px;"> <br>
            <button onclick="handleAnswer('はい')">はい</button>
            <button onclick="handleAnswer('いいえ')">いいえ</button>`;
    }
}


else if (mode === "dryclean") {
    if (step === 1) {
        questionText.textContent = "このマークはありますか？";
        answerArea.innerHTML = `
            <img src="img/do_not_dry_clean.jpg" alt="ドライクリーニング禁止"style="max-width:150px;"><br>
            <button onclick="handleAnswer('はい')">はい</button>
            <button onclick="handleAnswer('いいえ')">いいえ</button>`;
    } else if (step === 2) {
        questionText.textContent = "円の中の文字は何ですか？";
        answerArea.innerHTML = `
            <img src="img/dry_clean_p.jpg" alt="P"style="max-width:150px;"><img src="img/dry_clean_f.jpg" alt="F"style="max-width:150px;"><br>
            <button onclick="handleAnswer('P')">P</button>
            <button onclick="handleAnswer('F')">F</button>`;
    } else if (step === 3) {
        questionText.textContent = "下線はありますか？";
        answerArea.innerHTML = `
            <img src="img/dry_clean_p_gentle.jpg" alt="P弱"style="max-width:150px;"><img src="img/dry_clean_f_gentle.jpg" alt="F弱"style="max-width:150px;"><br>
            <button onclick="handleAnswer('はい')">はい</button>
            <button onclick="handleAnswer('いいえ')">いいえ</button>`;
    }
}


else if (mode === "wetclean") {
    if (step === 1) {
        questionText.textContent = "このマークはありますか？";
        answerArea.innerHTML = `
            <img src="img/do_not_wet_clean.jpg" alt="禁止"style="max-width:150px;"><br>
            <button onclick="handleAnswer('はい')">はい</button>
            <button onclick="handleAnswer('いいえ')">いいえ</button>`;
    } else if (step === 2) {
        questionText.textContent = "下線は何本ありますか？";
        answerArea.innerHTML = `
            <img src="img/wet_clean.jpg" alt="OK"style="max-width:150px;">
            <img src="img/wet_clean_gentle.jpg" alt="弱"style="max-width:150px;">
            <img src="img/wet_clean_very_gentle.jpg" alt="弱弱"style="max-width:150px;"><br>
            <button onclick="handleAnswer('なし')">なし</button>
            <button onclick="handleAnswer('1本')">1本</button>
            <button onclick="handleAnswer('2本')">2本</button>`;
    }
}



}


function handleAnswer(ans) {
    if (mode === "wash") {
        if (step === 1 && ans === "はい") {
            showResult("洗濯禁止", "この被服は家庭で洗濯できません。", "img/sentaku_kinshi.jpg");
            return;
        }
        if (step === 2) q2 = ans;
        if (step === 3) {
            q3 = ans;
            if (q2 === "はい") {
                let result = "";
                let message = "";
                let image = "";
                if (q3 === "なし") {
                    result = "手洗いOK";
                    message = "この被服は手洗いができます。";
                    image = "img/sentaku_handwash.jpg";
                } else if (q3 === "1本") {
                    result = "手洗いOK（弱）";
                    message = "この被服は手洗いができますが、弱く洗ってください。";
                    image = "img/sentaku_weak_handwash.jpg";
                } else {
                    result = "手洗いOK（非常に弱）";
                    message = "この被服は手洗いができますが、非常に弱く洗ってください。";
                    image = "img/sentaku_weakweak_30.jpg";
                }
                showResult(result, message, image);
                return;
            }
        }
    } else if (mode === "dry") {
        if (step === 1) q1 = ans;
        if (step === 2) q2 = ans;
        if (step === 3) {
            q3 = ans;
            let result = "";
            let message = "";
            let image = "";
            if (q1 === "タテ" && q2 === "ある" && q3 === "1本") {
                result = "日陰で吊り干し（脱水後）";
                message = "洗濯物を脱水した後、日陰で吊り干ししてください。";
                image = "img/dry_shade_hang_dry.jpg";
            } else if (q1 === "タテ" && q2 === "ない" && q3 === "1本") {
                result = "日なたで吊り干し（脱水後）";
                message = "洗濯物を脱水した後、日なたで吊り干ししてください。";
                image = "img/dry_sun_hang_dry.jpg";
            } else if (q1 === "タテ" && q2 === "ある" && q3 === "2本") {
                result = "日陰で吊り干し（濡れたまま）";
                message = "洗濯物を脱水せずに、日陰で吊り干ししてください。";
                image = "img/dry_shade_hang_wet.jpg";
            } else if (q1 === "タテ" && q2 === "ない" && q3 === "2本") {
                result = "日なたで吊り干し（濡れたまま）";
                message = "洗濯物を脱水せずに、日なたで吊り干ししてください。";
                image = "img/dry_sun_hang_wet.jpg";
            } else if (q1 === "ヨコ" && q2 === "ある" && q3 === "1本") {
                result = "日陰で平干し（脱水後）";
                message = "洗濯物を脱水した後、日陰で平干ししてください。";
                image = "img/dry_shade_flat_dry.jpg";
            } else if (q1 === "ヨコ" && q2 === "ない" && q3 === "1本") {
                result = "日なたで平干し（脱水後）";
                message = "洗濯物を脱水した後、日なたで平干ししてください。";
                image = "img/dry_sun_flat_dry.jpg";
            } else if (q1 === "ヨコ" && q2 === "ある" && q3 === "2本") {
                result = "日陰で平干し（濡れたまま）";
                message = "洗濯物を脱水せずに、日陰で平干ししてください。";
                image = "img/dry_shade_flat_wet.jpg";
            } else if (q1 === "ヨコ" && q2 === "ない" && q3 === "2本") {
                result = "日なたで平干し（濡れたまま）";
                message = "洗濯物を脱水せずに、日なたで平干ししてください。";
                image = "img/dry_sun_flat_wet.jpg";
            }
            showResult(result, message, image);
            return;
        }
    } else if (mode === "bleach") {
        if (step === 1 && ans === "はい") {
            showResult("漂白禁止", "漂白剤は使わないでください。", "img/hyouhaku_kinshi.jpg");
            return;
        }
        if (step === 1 && ans === "いいえ") {
            step = 2;
            showQuestion();
            return;
        }
        if (step === 2) {
            if (ans === "ある") {
                showResult("酸素系のみ", "漂白剤は酸素系漂白剤のみ使えます。", "img/hyouhaku_sanso.jpg");
            } else {
                showResult("漂白剤OK", "どの種類の漂白剤でも使えます。", "img/hyouhaku_allok.jpg");
            }
            return;
        }
    }

    else if (mode === "tumble") {
        if (step === 1 && ans === "はい") {
            showResult("タンブル乾燥禁止", "タンブル乾燥はできません。", "img/do_not_tumble_dry.jpg");
            return;
        }
        if (step === 1 && ans === "いいえ") {
            step = 2;
            showQuestion();
            return;
        }
        if (step === 2) {
            if (ans === "1個") {
                showResult("タンブル乾燥OK（弱）", "低温でタンブル乾燥できます。", "img/tumble_dry_low.jpg");
            } else {
                showResult("タンブル乾燥OK", "通常温度でタンブル乾燥できます。", "img/tumble_dry_normal.jpg");
            }
            return;
        }
    }


else if (mode === "iron") {
    if (step === 1 && ans === "はい") {
        showResult("アイロン禁止", "アイロンは使用できません。", "img/do_not_iron.jpg");
        return;
    }
    if (step === 1 && ans === "いいえ") {
        step = 2;
        showQuestion();
        return;
    }
    if (step === 2) {
        q1 = ans; // 点の数
        step = 3;
        showQuestion();
        return;
    }
    if (step === 3) {
        let result = "", message = "", image = "";
        if (q1 === "1個") {
            result = "アイロンOK（低温）";
            message = ans === "はい" ? "110℃でスチーム禁止" : "110℃でアイロン可能";
            image = ans === "はい" ? "img/iron_low_no_steam.jpg" : "img/iron_low.jpg";
        } else if (q1 === "2個") {
            result = "アイロンOK（中温）";
            message = "150℃でアイロン可能";
            image = "img/iron_medium.jpg";
        } else {
            result = "アイロンOK（高温）";
            message = "200℃でアイロン可能";
            image = "img/iron_high.jpg";
        }
        showResult(result, message, image);
        return;
    }
}


else if (mode === "dryclean") {
    if (step === 1 && ans === "はい") {
        showResult("ドライクリーニング禁止", "ドライクリーニングはできません。", "img/do_not_dry_clean.jpg");
        return;
    }
    if (step === 1 && ans === "いいえ") {
        step = 2;
        showQuestion();
        return;
    }
    if (step === 2) {
        q1 = ans; // P or F
        step = 3;
        showQuestion();
        return;
    }
    if (step === 3) {
        let result = "", message = "", image = "";
        if (q1 === "P") {
            if (ans === "はい") {
                result = "ドライクリーニングOK（P・弱）";
                message = "パークロロエチレン溶剤で弱い操作でクリーニング可能です。";
                image = "img/dry_clean_p_gentle.jpg";
            } else {
                result = "ドライクリーニングOK（P）";
                message = "パークロロエチレン溶剤でクリーニング可能です。";
                image = "img/dry_clean_p.jpg";
            }
        } else {
            if (ans === "はい") {
                result = "ドライクリーニングOK（F・弱）";
                message = "石油系溶剤で弱い操作でクリーニング可能です。";
                image = "img/dry_clean_f_gentle.jpg";
            } else {
                result = "ドライクリーニングOK（F）";
                message = "石油系溶剤でクリーニング可能です。";
                image = "img/dry_clean_f.jpg";
            }
        }
        showResult(result, message, image);
        return;
    }
}


else if (mode === "wetclean") {
    if (step === 1 && ans === "はい") {
        showResult("ウェットクリーニング禁止", "ウェットクリーニングはできません。", "img/do_not_wet_clean.jpg");
        return;
    }
    if (step === 1 && ans === "いいえ") {
        step = 2;
        showQuestion();
        return;
    }
    if (step === 2) {
        let result = "", message = "", image = "";
        if (ans === "なし") {
            result = "ウェットクリーニングOK";
            message = "通常のウェットクリーニングが可能です。";
            image = "img/wet_clean.jpg";
        } else if (ans === "1本") {
            result = "ウェットクリーニングOK（弱）";
            message = "弱い操作でウェットクリーニングが可能です。";
            image = "img/wet_clean_gentle.jpg";
        } else {
            result = "ウェットクリーニングOK（弱弱）";
            message = "非常に弱い操作でウェットクリーニングが可能です。";
            image = "img/wet_clean_very_gentle.jpg";
        }
        showResult(result, message, image);
        return;
    }
}


    step++;
    showQuestion();
}

function handleTemp() {
    temp = document.getElementById("tempInput").value;
    let result = "";
    let message = "";
    let image = "";
    if (q2 === "はい") {
        if (q3 === "なし") {
            result = "手洗いOK";
            message = "この被服は手洗いができます。";
            image = "img/sentaku_handwash.jpg";
        } else if (q3 === "1本") {
            result = "手洗いOK（弱）";
            message = "この被服は手洗いができますが、弱く洗ってください。";
            image = "img/sentaku_weak_handwash.jpg";
        } else {
            result = "手洗いOK（非常に弱）";
            message = "この被服は手洗いができますが、非常に弱く洗ってください。";
            image = "img/sentaku_weakweak_30.jpg";
        }
    } else {
        if (q3 === "なし") {
            result = `洗濯 ${temp}℃`;
            message = `洗濯機で洗濯ができます。液温は${temp}℃以下にしてください。`;
            image = `img/sentaku_${temp}.jpg`;
        } else if (q3 === "1本") {
            result = `洗濯（弱） ${temp}℃`;
            message = `「おしゃれ着コース」など、洗濯機の比較的弱いコース洗濯ができます。液温は${temp}℃以下で洗ってください。`;
            image = `img/sentaku_weak_${temp}.jpg`;
        } else {
            result = `洗濯（弱弱） ${temp}℃`;
            message = `「ホームクリーニングコース」など洗濯機の非常に弱いコースで洗濯ができます。液温は${temp}℃以下で洗ってください。`;
            image = temp === "30" ? "img/sentaku_weakweak_30.jpg" : "img/sentaku_weakweak_40.jpg";
        }
    }

    showResult(result, message, image);
}

function showResult(result, message, image) {
    document.getElementById("question-area").style.display = "none";
    resultArea.style.display = "block";
    resultText.textContent = `${result}：${message}`;
    resultImage.src = image;
 
}



function restart() {
    step = 1;
    q1 = q2 = q3 = temp = "";
    nextDryBtn.style.display = "none";
    document.getElementById("question-area").style.display = "block";
    resultArea.style.display = "none";
    showQuestion();
}



function startWash() {
    mode = "wash";
    step = 1;
    restart();
    setTimeout(() => {
        document.getElementById("question-area").scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
}


function startDry() {
    mode = "dry";
    step = 1;
    restart();
    setTimeout(() => {
        document.getElementById("question-area").scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
}


function startBleach() {
    mode = "bleach";
    step = 1;
    restart();
    setTimeout(() => {
        document.getElementById("question-area").scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
}

function startTumble() {
    mode = "tumble";
    step = 1;
    restart();
    setTimeout(() => {
        document.getElementById("question-area").scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
}


function startIron() {
    mode = "iron";
    step = 1;
    restart();
   setTimeout(() => {
        document.getElementById("question-area").scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
}


function startDryClean() {
    mode = "dryclean";
    step = 1;
    restart();
   setTimeout(() => {
        document.getElementById("question-area").scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
}


function startWetClean() {
    mode = "wetclean";
    step = 1;
    restart();
   setTimeout(() => {
        document.getElementById("question-area").scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
}



function scrollToQuestion() {
    setTimeout(() => {
        document.getElementById("question-area").scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
}



