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
            'remark', 'desc', 'action', 'operate', 'index',
            'spec', 'type', 'name', 'address', 'level', 'mode', 'show',
            'deptName', 'accountPeriod', '账期', '账龄', '是否一票制',
            'rule', 'Rule', 'rate', 'Rate', 'interest', 'Interest',
            '计息', '规则', '利率', '单价', '是否关联框架合同'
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

        // 先判断是否是数值列 (尝试求和)
        const values = data.map(item => Number(item[prop]))
        if (!values.every(value => isNaN(value))) {
            // 检查是否含有小数位数 (只要有一个非0且有小数的数据，就标记为有小数)
            // 注意：检查 item[prop] 原始值，因为 Number() 转换后 1.00 会变成 1
            // 但对于统计显示要求，通常关注的是数值本身的性质。如果用户输入 1.00，数据库存 1.00，读取出来可能是 1
            // 这里使用 values (Number) 来判断是否整数即可满足 "不含有小数位的" 这一描述。
            // 因为如果全是整数，sum 也就是整数。
            // 但是 "列数据如果不为0，且含有小数位的" -> 比如 1.5, 2.0. 2.0 是整数。
            // 只要有一个值是小数，整列统计就应该保留小数精度。
            let hasDecimals = false
            data.forEach(item => {
                const val = Number(item[prop])
                if (!isNaN(val) && val !== 0 && !Number.isInteger(val)) {
                    hasDecimals = true
                }
            })

            // 求和
            const sum = values.reduce((prev, curr) => {
                const value = Number(curr)
                if (!isNaN(value)) {
                    return prev + curr
                } else {
                    return prev
                }
            }, 0)

            // 4. 根据字段名/表头名 格式化
            const lowerProp = prop ? prop.toLowerCase() : ''
            const lowerLabel = label ? label.toLowerCase() : ''

            if (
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
                lowerProp.includes('weight') ||
                lowerLabel.includes('重量')
            ) {
                // 重量 -> 如果全为0或全为整数，显示整数；如果有小数，保留3位
                if (sum === 0) {
                    sums[index] = 0
                } else {
                    sums[index] = hasDecimals ? sum.toFixed(3) : sum
                }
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
                // 金额 -> 如果全为0或全为整数，显示整数；如果有小数，保留2位
                if (sum === 0) {
                    sums[index] = 0
                } else {
                    sums[index] = hasDecimals ? sum.toFixed(2) : sum
                }
            } else {
                // 其他数值类型 -> 动态精度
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
        } else {
            sums[index] = ''
        }
    })

    return sums
}
