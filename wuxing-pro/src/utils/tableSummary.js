/**
 * 通用表格合计方法
 * @param {Object} param el-table summary-method 的参数 { columns, data }
 * @returns {Array} 合计行数据
 */
export function getTableSummaries(param) {
    const { columns, data } = param
    const sums = []

    columns.forEach((column, index) => {
        // 1. 第一列显示 "合计"
        if (index === 0) {
            sums[index] = '合计'
            return
        }

        // 2. 获取列的 property (字段名) 和 label (表头名)
        const prop = column.property
        const label = column.label

        // 3. 如果没有 property，或者属于不需要统计的字段，直接返回空
        // 排除列表：ID、时间、日期、状态、编码、电话、备注、操作、序号、索引
        // 以及 规格、型号、材质、单位、类型、名称、地址、部门、账期、规则、利率、单价
        const excludeKeywords = [
            'id', 'Id', 'status', 'Status', 'state', 'State',
            'time', 'Time', 'date', 'Date', 'create', 'update',
            'code', 'Code', 'no', 'No', 'phone', 'mobile',
            'orderNum', '单号',
            'remark', 'desc', 'action', 'operate', '操作', 'index',
            'spec', 'type', 'name', 'address', 'level', 'mode', 'show',
            'deptName', 'accountPeriod', '账期', '账龄', '是否一票制',
            'rule', 'Rule', 'rate', 'Rate', 'interest', 'Interest',
            '计息', '规则', '利率', '单价', '是否关联框架合同', '件重（吨/件）', '件重',
            'freightPrice', 'dailyFourEPrice', 'priceGap', 'salesShippingFee',
            'salesMarkup'
        ]

        // Check if property OR label matches any keyword
        const isExcluded = excludeKeywords.some(keyword => {
            const k = keyword.toLowerCase()
            // Check property
            if (prop && prop.toLowerCase().includes(k)) return true
            // Check label (only if label exists)
            if (label && label.toLowerCase().includes(k)) return true
            return false
        })

        const isSpecialExclude =
            (prop === 'length') || (label && label.includes('米数')) ||
            (prop === 'specification') || (label && label.includes('规格'))

        if (isExcluded || isSpecialExclude) {
            sums[index] = ''
            return
        }

        // 4. 根据字段名/表头名 格式化
        const lowerProp = prop ? prop.toLowerCase() : ''
        const lowerLabel = label ? label.toLowerCase() : ''

        // 优化：实时统计逻辑
        // 不再通过 every(isNaN) 判断，以此支持“一边输入一边统计”的场景（输入过程可能产生空字符串或非法数字）
        // 遇到无法转为数字的值，视为0处理，保证合计行不闪烁、不消失
        const sum = data.reduce((prev, curr) => {
            const value = Number(curr[prop])
            if (!isNaN(value)) {
                return prev + value
            } else {
                return prev
            }
        }, 0)

        if (
            lowerProp.includes('weight') ||
            lowerLabel.includes('重量')
        ) {
            // 重量 -> 优先匹配，强制保留3位
            sums[index] = sum.toFixed(3)
        } else if (
            lowerProp.includes('piece') ||
            lowerProp.includes('quantity') ||
            lowerProp.includes('count') ||
            lowerProp.includes('num') ||
            lowerLabel.includes('件数') ||
            lowerLabel.includes('数量')
        ) {
            // 件数 -> 整数
            sums[index] = Math.round(sum)
        } else if (
            lowerProp.includes('price') ||
            lowerProp.includes('amount') ||
            lowerProp.includes('money') ||
            lowerProp.includes('cost') ||
            lowerLabel.includes('金额') ||
            lowerLabel.includes('单价') ||
            lowerLabel.includes('总价') ||
            lowerLabel.includes('费用')
        ) {
            // 金额 -> 强制保留2位
            sums[index] = sum.toFixed(2)
        } else {
            // 其他数值类型 -> 动态精度
            // 只有当该列实际存在数值时才显示统计，否则为空（避免非数值列显示0）
            // 但为了“实时”体验，如果列中全是空/非法值，可能也想显示0？
            // 保持原逻辑：尝试判断是否全是NaN。但这次我们只针对“动态精度”类型做检查
            // 如果是 Quantity/Weight/Amount，我们强制显示0.00/0.000 (业务倾向)

            // 检查该列是否有有效数据（用于 deciding logic for 'other' types）
            const hasValidNumber = data.some(item => !isNaN(Number(item[prop])) && item[prop] !== '' && item[prop] !== null)

            if (!hasValidNumber) {
                sums[index] = ''
                return
            }

            let maxDecimals = 0
            data.forEach(item => {
                const val = item[prop]
                if (val !== null && val !== undefined && val !== '') {
                    const strVal = String(val)
                    if (strVal.includes('.')) {
                        const decimalLen = (strVal.split('.')[1] || '').length
                        if (decimalLen > maxDecimals) {
                            maxDecimals = decimalLen
                        }
                    }
                }
            })
            sums[index] = sum.toFixed(maxDecimals)
        }
    })

    return sums
}
