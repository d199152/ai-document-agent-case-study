# GovDoc 批次評測摘要

## 資料概況

- 總筆數：50
- 完成：50
- 不支援而略過：0
- 錯誤：0
- 狀態分布：completed=50
- 文件類型分布：函=25、簽=25
- Judge 解析狀態：parsed=50、not_parsed=0、not_run=0

## Judge 設定

- 設定 1：backend=offline_vllm，model=gpt-oss-120b，base_url=http://127.0.0.1:8890，temperature=0.0，max_tokens=4096

## 分數統計

- 統計欄位：final_total_score
- 有效分數筆數：50
- 平均：87.8
- 最高：100
- 最低：55
- 標準差：11.45

## 常見扣分規則

- L2 deterministic：沒有失敗規則。
- LLM judge：F-ENDING=27、F-OPENING=21、M-SUBJ-PURPOSE=14、M-PROMPT-CONTENT=7、F-NUM-TEXT=4、F-TITLE-UP=4、M-ENTITY-ALIGN=3、F-CONCISE-L3=3、F-COPY=3、F-EXPECT-LETTER-L3=3

詳細逐筆分數請看 `detailed_scores.csv`；逐規則結果請看 `detailed_rule_scores.csv`；完整 JSON 請看 `reports.jsonl`。
