export default {
  methods: {
    /**
     * 自适应表格列宽
     * @param {string|object|array} tableRefOrInstance 表格ref名称、表格实例或实例数组
     * @param {string|array} dataOrPropName 数据属性名称或直接的数据数组，默认为 'tableData'
     */
    autoFitColumns(tableRefOrInstance, dataOrPropName = 'tableData') {
      this.$nextTick(() => {
        let tables = []
        if (typeof tableRefOrInstance === 'string') {
          const ref = this.$refs[tableRefOrInstance]
          if (Array.isArray(ref)) {
            tables = ref
          } else if (ref) {
            tables = [ref]
          }
        } else if (tableRefOrInstance) {
          tables = Array.isArray(tableRefOrInstance) ? tableRefOrInstance : [tableRefOrInstance]
        }

        if (!tables.length) return

        let tableData = []
        if (typeof dataOrPropName === 'string') {
          tableData = this[dataOrPropName] || []
        } else {
          tableData = dataOrPropName || []
        }

        tables.forEach(table => {
          if (!table) return
          // 处理有 property 或 label，但没有固定宽度的列
          const columns = (table.columns || []).filter(col => (col.property || col.label) && !col.width)

          // 如果是循环出的表格，可能传进来的是共享的数据或是特定的局部数据
          // 这里如果是数组形式的 tables，通常意味着它们共用相同的数据结构，但如果是单个实例则更精准
          const currentData = Array.isArray(table.data) ? table.data : tableData

          columns.forEach(col => {
            let maxWidth = this.getHeaderWidth(col) // 获取表头宽度

            if (col.property && currentData.length) {
              currentData.forEach(row => {
                const val = this.getCellValue(row, col.property)
                if (val !== undefined && val !== null) {
                  const cellWidth = this.measureTextWidth(val.toString(), '14px')
                  maxWidth = Math.max(maxWidth, cellWidth)
                }
              })
            }

            // 如果是“操作”列，给一个保底宽度
            if (col.label === '操作') {
              maxWidth = Math.max(maxWidth, 80)
            }

            // 设置最小宽度 = 最大内容宽度 + 边距补完
            col.minWidth = Math.ceil(maxWidth) + 40
          })

          if (table.doLayout) {
            table.doLayout()
          }
        })
      })
    },

    /**
     * 使用 Canvas 测量文本宽度（性能更优，且更准确）
     */
    measureTextWidth(text, fontSize = '14px', fontWeight = 'normal') {
      if (!text) return 0
      if (!this.__canvas) {
        this.__canvas = document.createElement('canvas')
      }
      const context = this.__canvas.getContext('2d')
      // 设置字体样式，需与表格样式保持一致
      context.font = `${fontWeight} ${fontSize} "Helvetica Neue", Helvetica, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", Arial, sans-serif`
      const metrics = context.measureText(text)
      return metrics.width
    },

    /**
     * 获取表头预期宽度
     */
    getHeaderWidth(col) {
      if (!col.label) return 0
      // 表头通常是加粗的 (600 或 bold)
      let width = this.measureTextWidth(col.label, '14px', 'bold')

      // 如果有排序功能，增加约 24px 的图标空间
      if (col.sortable) {
        width += 24
      }
      // 如果有筛选功能，增加约 20px 的图标空间
      if (col.filterable || (col.filterMultiple !== undefined)) {
        width += 20
      }
      return width
    },

    /**
     * 获取单元格值，支持 a.b.c 嵌套路径
     */
    getCellValue(row, prop) {
      if (!prop) return ''
      return prop.split('.').reduce((o, k) => (o || {})[k], row) ?? ''
    }
  }
}
